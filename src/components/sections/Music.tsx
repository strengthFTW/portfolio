import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { musicContent } from "../../data/content";
import { BsMusicNoteBeamed, BsX } from "react-icons/bs";

// ── Types ──────────────────────────────────────────────────────────────────
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
  }
}
interface SpotifyIFrameAPI {
  createController: (
    el: HTMLElement,
    opts: { uri: string; width: string; height: string },
    cb: (ctrl: SpotifyEmbedController) => void
  ) => void;
}
interface SpotifyEmbedController {
  addListener: (
    event: string,
    cb: (e: { data: { isPaused: boolean } }) => void
  ) => void;
}

// ── Singleton so the API reference survives re-renders / HMR ──────────────
let _spotifyApi: SpotifyIFrameAPI | null = null;
const _waitQueue: Array<(api: SpotifyIFrameAPI) => void> = [];

function requestApi(cb: (api: SpotifyIFrameAPI) => void) {
  if (_spotifyApi) { cb(_spotifyApi); return; }
  _waitQueue.push(cb);
  if (!document.querySelector('script[src*="spotify.com/embed/iframe-api"]')) {
    window.onSpotifyIframeApiReady = (api) => {
      _spotifyApi = api;
      _waitQueue.splice(0).forEach((fn) => fn(api));
    };
    const s = document.createElement("script");
    s.src = "https://open.spotify.com/embed/iframe-api/v1";
    s.async = true;
    document.body.appendChild(s);
  }
}

// ── Spotify logo ───────────────────────────────────────────────────────────
function SpotifyIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────
export default function Music() {
  const embedRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const playlistId =
    musicContent.playlistUrl.match(/playlist\/([a-zA-Z0-9]+)/)?.[1] ?? "";

  useEffect(() => {
    let mounted = true;

    requestApi((api) => {
      if (!mounted || !embedRef.current) return;
      api.createController(
        embedRef.current,
        { uri: `spotify:playlist:${playlistId}`, width: "100%", height: "152" },
        (ctrl) => {
          if (!mounted) return;
          setIsLoading(false);
          ctrl.addListener("playback_update", () => {
            // state logic removed
          });
        }
      );
    });

    // postMessage fallback
    const onMessage = (ev: MessageEvent) => {
      if (!ev.origin.includes("spotify.com")) return;
      try {
        // state logic removed
      } catch { /* ignore */ }
    };
    window.addEventListener("message", onMessage);
    return () => { mounted = false; window.removeEventListener("message", onMessage); };
  }, [playlistId]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="Music">

      {/* Spotify player — always mounted so audio never stops on close */}
      <motion.div
        initial={false}
        animate={
          isVisible
            ? { opacity: 1, scale: 1, y: 0, pointerEvents: "auto" }
            : { opacity: 0, scale: 0.9, y: 20, pointerEvents: "none" }
        }
        transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
        className="absolute bottom-20 right-0 w-[350px] md:w-[400px] max-w-[calc(100vw-3rem)]"
        aria-hidden={!isVisible}
      >
        <div className="bg-[var(--surface)] border border-[var(--border)]/20 backdrop-blur-sm overflow-hidden shadow-xl">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b border-[var(--border)]/10">
            <div className="flex items-center gap-2">
              <SpotifyIcon size={14} />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                {musicContent.title}
              </span>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="w-6 h-6 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="Close player"
            >
              <BsX size={20} />
            </button>
          </div>

          {/* Embed — Spotify IFrame API renders here */}
          <div className="relative w-full h-[152px] bg-[var(--bg-secondary)]">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] animate-pulse">
                  Loading...
                </span>
              </div>
            )}
            <div
              ref={embedRef}
              className={`w-full h-full transition-opacity duration-500 ${isLoading ? "opacity-0" : "opacity-100"}`}
            />
          </div>
        </div>
      </motion.div>

      {/* Music button */}
      <div className="relative">
        <motion.button
          onClick={() => setIsVisible(!isVisible)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`relative w-14 h-14 flex items-center justify-center border transition-all duration-300 ${
            isVisible
              ? "bg-[var(--accent)] border-[var(--accent)] text-[var(--bg-primary)]"
              : "bg-[var(--bg-primary)] border-[var(--border)]/20 text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          }`}
          aria-label={isVisible ? "Hide Music Player" : "Show Music Player"}
        >
          <AnimatePresence mode="wait">
            {isVisible ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <BsX className="w-7 h-7" />
              </motion.span>
            ) : (
              <motion.span
                key="note"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <BsMusicNoteBeamed className="w-5 h-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
