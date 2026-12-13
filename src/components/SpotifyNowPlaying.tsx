import { useState, useEffect, useCallback, useRef } from 'react';
import { siteConfig } from '../data/siteConfig';

type SpotifyState = {
  loading: boolean;
  isPlaying: boolean;
  discordStatus: string;
  track: string | null;
  artist: string | null;
  url: string | null;
  imageUrl: string | null;
  endMs: number | null;
};

type LanyardSpotify = {
  track_id?: string | null;
  song?: string | null;
  artist?: string | null;
  album_art_url?: string | null;
  timestamps?: {
    start?: number;
    end?: number;
  };
};

type LanyardActivity = {
  type?: number;
  name?: string;
  details?: string;
  state?: string;
  sync_id?: string;
  assets?: {
    large_image?: string;
  };
  timestamps?: {
    start?: number;
    end?: number;
  };
};

type LanyardPresence = {
  discord_status?: string;
  listening_to_spotify?: boolean;
  spotify?: LanyardSpotify | null;
  activities?: LanyardActivity[];
};

const DISCORD_ID = siteConfig.socials.discord.lanyardId;

const INITIAL_STATE: SpotifyState = {
  loading: true,
  isPlaying: false,
  discordStatus: 'offline',
  track: null,
  artist: null,
  url: null,
  imageUrl: null,
  endMs: null,
};

function formatArtists(raw?: string | null): string | null {
  if (!raw) return null;
  return raw.replace(/;\s*/g, ', ').trim() || null;
}

function resolveSpotifyAssetImage(largeImage?: string): string | null {
  if (!largeImage) return null;
  if (largeImage.startsWith('spotify:')) {
    return `https://i.scdn.co/image/${largeImage.slice('spotify:'.length)}`;
  }
  if (largeImage.startsWith('https://') || largeImage.startsWith('http://')) {
    return largeImage;
  }
  return null;
}

function parsePresence(data?: LanyardPresence | null): SpotifyState {
  const discordStatus = data?.discord_status ?? 'offline';

  if (data?.listening_to_spotify && data?.spotify?.song) {
    const s = data.spotify;
    return {
      loading: false,
      isPlaying: true,
      discordStatus,
      track: s.song ?? null,
      artist: formatArtists(s.artist),
      url: s.track_id ? `https://open.spotify.com/track/${s.track_id}` : 'https://open.spotify.com',
      imageUrl: s.album_art_url ?? null,
      endMs: s.timestamps?.end ?? null,
    };
  }

  // Fallback: check Discord Listening activity (type === 2) if spotify object is omitted
  const spotifyActivity = data?.activities?.find(
    (act) => act.type === 2 && act.name?.toLowerCase() === 'spotify' && act.details
  );
  if (spotifyActivity?.details) {
    return {
      loading: false,
      isPlaying: true,
      discordStatus,
      track: spotifyActivity.details,
      artist: formatArtists(spotifyActivity.state),
      url: spotifyActivity.sync_id
        ? `https://open.spotify.com/track/${spotifyActivity.sync_id}`
        : 'https://open.spotify.com',
      imageUrl: resolveSpotifyAssetImage(spotifyActivity.assets?.large_image),
      endMs: spotifyActivity.timestamps?.end ?? null,
    };
  }

  return {
    loading: false,
    isPlaying: false,
    discordStatus,
    track: null,
    artist: null,
    url: null,
    imageUrl: null,
    endMs: null,
  };
}

// Spotify green SVG icon
function SpotifyIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-6 w-6 shrink-0 transition-colors ${active ? 'text-[#1DB954]' : 'text-[#1DB954]/55'}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M6.8 9.2c3.9-1.2 8.1-.9 11.4 1" fill="none" stroke="#111" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7.6 12c3.3-1 6.8-.7 9.7.8" fill="none" stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8.5 14.6c2.7-.8 5.4-.6 7.7.6" fill="none" stroke="#111" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

// Audio-reactive equalizer bars
function EqBars({ active }: { active: boolean }) {
  return (
    <div className="flex items-end gap-[2px] shrink-0" style={{ height: 18 }} aria-hidden="true">
      <span className={`w-[3px] rounded-sm bg-[#1DB954] ${active ? 'eq-bar-1' : 'opacity-30'}`} style={{ height: active ? 14 : 5 }} />
      <span className={`w-[3px] rounded-sm bg-[#1DB954] ${active ? 'eq-bar-2' : 'opacity-30'}`} style={{ height: active ? 18 : 8 }} />
      <span className={`w-[3px] rounded-sm bg-[#1DB954] ${active ? 'eq-bar-3' : 'opacity-30'}`} style={{ height: active ? 10 : 4 }} />
      <span className={`w-[3px] rounded-sm bg-[#1DB954] ${active ? 'eq-bar-4' : 'opacity-30'}`} style={{ height: active ? 16 : 7 }} />
    </div>
  );
}

export default function SpotifyNowPlaying({ className = '' }: { className?: string }) {
  const [spotify, setSpotify] = useState<SpotifyState>(INITIAL_STATE);
  const mountedRef = useRef(true);

  const fetchSpotifyRest = useCallback(async () => {
    try {
      const res = await fetch(
        `https://api.lanyard.rest/v1/users/${DISCORD_ID}?t=${Date.now()}`,
        { cache: 'no-store' }
      );
      if (!res.ok) return;
      const json = await res.json();
      if (!mountedRef.current || !json?.success) return;
      setSpotify(parsePresence(json.data as LanyardPresence));
    } catch {
      if (mountedRef.current) {
        setSpotify((prev) => (prev.loading ? { ...prev, loading: false } : prev));
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    let ws: WebSocket | null = null;
    let heartbeatTimer: ReturnType<typeof setInterval> | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let retryDelayMs = 2000;

    const clearTimers = () => {
      if (heartbeatTimer) {
        clearInterval(heartbeatTimer);
        heartbeatTimer = null;
      }
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
    };

    const connectWebSocket = () => {
      if (!mountedRef.current) return;
      try {
        ws = new WebSocket('wss://api.lanyard.rest/socket');
      } catch {
        return;
      }

      ws.onmessage = (event) => {
        if (!mountedRef.current) return;
        try {
          const msg = JSON.parse(event.data);

          // Op 1: Hello -> subscribe & start heartbeat
          if (msg.op === 1) {
            retryDelayMs = 2000;
            const intervalMs = msg.d?.heartbeat_interval ?? 30_000;
            ws?.send(
              JSON.stringify({
                op: 2,
                d: { subscribe_to_id: DISCORD_ID },
              })
            );
            if (heartbeatTimer) clearInterval(heartbeatTimer);
            heartbeatTimer = setInterval(() => {
              if (ws?.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ op: 3 }));
              }
            }, intervalMs);
            return;
          }

          // Op 0: Real-time INIT_STATE / PRESENCE_UPDATE events
          if (
            msg.op === 0 &&
            (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE') &&
            msg.d
          ) {
            const presence: LanyardPresence =
              DISCORD_ID in msg.d ? msg.d[DISCORD_ID] : msg.d;
            setSpotify(parsePresence(presence));
          }
        } catch {
          // Ignore malformed frame
        }
      };

      ws.onclose = () => {
        if (heartbeatTimer) {
          clearInterval(heartbeatTimer);
          heartbeatTimer = null;
        }
        if (!mountedRef.current) return;
        reconnectTimer = setTimeout(() => {
          retryDelayMs = Math.min(retryDelayMs * 1.5, 30_000);
          connectWebSocket();
        }, retryDelayMs);
      };

      ws.onerror = () => {
        ws?.close();
      };
    };

    // Immediate HTTP fetch + real-time WebSocket stream
    fetchSpotifyRest();
    connectWebSocket();

    // Safety fallback poll in case WS drops silently & instant sync when tab regains focus
    const safetyPoll = setInterval(fetchSpotifyRest, 30_000);
    const onVisibility = () => {
      if (!document.hidden) {
        fetchSpotifyRest();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mountedRef.current = false;
      clearTimers();
      clearInterval(safetyPoll);
      document.removeEventListener('visibilitychange', onVisibility);
      ws?.close();
    };
  }, [fetchSpotifyRest]);

  // If the current track's end timestamp passes, trigger a quick REST check if WS hasn't pushed yet
  useEffect(() => {
    if (!spotify.isPlaying || !spotify.endMs) return;
    const msRemaining = spotify.endMs - Date.now();
    if (msRemaining <= 0) return;

    const endTimer = setTimeout(() => {
      fetchSpotifyRest();
    }, msRemaining + 1500);

    return () => clearTimeout(endTimer);
  }, [spotify.isPlaying, spotify.endMs, spotify.track, fetchSpotifyRest]);

  const isOnline = spotify.isPlaying && Boolean(spotify.track);

  return (
    <div className={`flex items-center gap-3 overflow-hidden font-instrumentsans ${className}`.trim()}>
      {/* Rotating Vinyl Disc / Album Art */}
      <div className="relative h-7 w-7 shrink-0 flex items-center justify-center">
        {isOnline && spotify.imageUrl ? (
          <>
            <img
              src={spotify.imageUrl}
              alt={spotify.track ?? 'Album cover'}
              className="h-7 w-7 rounded-full object-cover border border-border-primary vinyl-spin"
            />
            {/* Vinyl centre hole */}
            <span className="absolute h-2 w-2 rounded-full bg-bg-primary border border-border-primary/40 pointer-events-none" />
          </>
        ) : (
          <SpotifyIcon active={isOnline} />
        )}
      </div>

      {/* Equalizer Visualizer */}
      <EqBars active={isOnline} />

      {/* Label + Track info */}
      <div className="min-w-0 flex-1 text-xs truncate text-text-secondary">
        {isOnline ? (
          <a
            href={spotify.url ?? 'https://open.spotify.com'}
            target="_blank"
            rel="noopener noreferrer"
            className="block max-w-full truncate hover:underline hover:text-text-primary transition-colors"
            title={`${spotify.track}${spotify.artist ? ` by ${spotify.artist}` : ''}`}
          >
            <span className="font-semibold text-[#1DB954]">Now Playing</span>
            <span className="mx-1 opacity-30">·</span>
            <span className="text-text-primary">{spotify.track}</span>
            {spotify.artist && <span className="ml-1 opacity-60">by {spotify.artist}</span>}
          </a>
        ) : spotify.loading ? (
          <span className="opacity-50">Syncing Spotify...</span>
        ) : (
          <span className="opacity-55">
            {spotify.discordStatus === 'offline'
              ? 'Not listening · Offline'
              : 'Not listening right now'}
          </span>
        )}
      </div>
    </div>
  );
}
