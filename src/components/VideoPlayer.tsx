import { useEffect, useRef, useState } from "react";
import {
  Captions,
  CaptionsOff,
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { assetUrl, videoSource, type Video } from "../lib/content";

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

export default function VideoPlayer({ video }: { video: Video }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [speedOpen, setSpeedOpen] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setStarted(false);
    setPlaying(false);
    setCurrent(0);
    setDuration(0);
    setError(false);
  }, [video.id, video.src, video.externalUrl]);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    element.volume = volume;
    element.muted = muted;
    element.playbackRate = rate;
  }, [volume, muted, rate]);

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!speedOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (shellRef.current && !shellRef.current.contains(event.target as Node)) {
        setSpeedOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSpeedOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [speedOpen]);

  const syncCaptions = (enabled: boolean) => {
    const element = videoRef.current;
    if (!element) return;
    const track = element.textTracks[0];
    if (track) track.mode = enabled ? "showing" : "hidden";
  };

  const togglePlay = async () => {
    const element = videoRef.current;
    if (!element) return;
    try {
      if (element.paused) {
        await element.play();
        setStarted(true);
      } else {
        element.pause();
      }
    } catch {
      setError(true);
    }
  };

  const toggleMute = () => setMuted((value) => !value);

  const toggleCaptions = () => {
    setCaptionsOn((value) => {
      syncCaptions(!value);
      return !value;
    });
  };

  const toggleFullscreen = async () => {
    if (!shellRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await shellRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      /* Fullscreen may be blocked by browser policy. */
    }
  };

  const progress = duration > 0 ? (current / duration) * 100 : 0;
  const volumePercent = muted ? 0 : volume * 100;

  return (
    <div
      ref={shellRef}
      className="video-shell overflow-hidden border border-ivory/15 bg-forest-deep"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={videoSource(video)}
          poster={assetUrl(video.poster)}
          preload="metadata"
          playsInline
          onPlay={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => {
            setDuration(event.currentTarget.duration);
            syncCaptions(captionsOn);
          }}
          onError={() => setError(true)}
          className="h-full w-full object-cover"
          aria-label={`Video: ${video.title}`}
          onClick={() => void togglePlay()}
        >
          {video.subtitleSrc && (
            <track
              kind="captions"
              src={assetUrl(video.subtitleSrc)}
              srcLang={video.subtitleLanguage}
              label={video.subtitleLabel}
              default
            />
          )}
        </video>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 bg-gradient-to-b from-black/55 to-transparent p-4 sm:p-5">
          <span className="border border-ivory/25 bg-forest-deep/65 px-2.5 py-1 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-ivory/85 backdrop-blur-sm">
            {video.status}
          </span>
          {captionsOn && (
            <span className="hidden border border-ivory/20 bg-forest-deep/55 px-2.5 py-1 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-ivory/70 sm:inline">
              CC · {video.subtitleLabel}
            </span>
          )}
        </div>

        {!started && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-forest-deep/25">
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label={`Play ${video.title}`}
              className="inline-flex h-16 w-16 items-center justify-center border border-ivory/55 bg-forest-deep/45 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-forest sm:h-20 sm:w-20"
            >
              <Play aria-hidden="true" className="ml-1 h-6 w-6" strokeWidth={1.25} />
            </button>
            <p className="mt-4 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory/80">
              Play interview reel
            </p>
            <p className="mt-1.5 max-w-[26rem] px-5 text-center text-[0.62rem] leading-relaxed text-ivory/50">
              {video.status} · Captions are enabled by default. Press CC in the controls to turn them off.
            </p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-forest-deep/95 p-6 text-center">
            <div>
              <p className="font-serif text-xl text-ivory">The video source could not be loaded.</p>
              <p className="mt-2 text-[0.8rem] text-ivory/60">
                Check the video path or external URL in content/media.json, then rebuild the site.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-forest-deep px-3 pb-3 pt-2.5 sm:px-4">
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(current, duration || 0)}
          onChange={(event) => {
            const next = Number(event.target.value);
            setCurrent(next);
            if (videoRef.current) videoRef.current.currentTime = next;
          }}
          aria-label="Video progress"
          className="player-range w-full"
          style={{
            background: `linear-gradient(to right, #A68C6D ${progress}%, rgba(245,242,234,0.24) ${progress}%)`,
          }}
          disabled={!duration}
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-y-3">
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label={playing ? "Pause video" : "Play video"}
              className="inline-flex h-9 w-9 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
            >
              {playing ? (
                <Pause aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Play aria-hidden="true" className="ml-0.5 h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
            <span className="font-sans text-[0.7rem] tabular-nums text-ivory/65">
              {formatTime(current)} <span className="text-ivory/30">/</span>{" "}
              {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <div className="relative">
              <button
                type="button"
                onClick={() => setSpeedOpen((value) => !value)}
                aria-label={`Playback speed: ${rate}x`}
                aria-haspopup="menu"
                aria-expanded={speedOpen}
                className="inline-flex h-9 min-w-9 items-center justify-center border border-ivory/20 px-2 text-[0.66rem] font-semibold tabular-nums text-ivory/75 transition-colors hover:border-ivory/60 hover:text-ivory"
              >
                {rate}×
              </button>
              {speedOpen && (
                <div
                  role="menu"
                  aria-label="Playback speed"
                  className="absolute bottom-12 right-0 z-20 w-24 border border-ivory/20 bg-forest-deep py-1 shadow-xl"
                >
                  {SPEEDS.map((speed) => (
                    <button
                      key={speed}
                      type="button"
                      role="menuitemradio"
                      aria-checked={rate === speed}
                      onClick={() => {
                        setRate(speed);
                        setSpeedOpen(false);
                      }}
                      className={`block w-full px-3 py-2 text-left text-[0.68rem] tabular-nums transition-colors hover:bg-ivory/10 ${
                        rate === speed ? "text-earth" : "text-ivory/70"
                      }`}
                    >
                      {speed}×
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleCaptions}
              aria-label={captionsOn ? "Turn subtitles off" : "Turn subtitles on"}
              aria-pressed={captionsOn}
              className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
                captionsOn
                  ? "border-earth/70 bg-earth/15 text-ivory"
                  : "border-ivory/20 text-ivory/60 hover:border-ivory/50 hover:text-ivory"
              }`}
            >
              {captionsOn ? (
                <Captions aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <CaptionsOff aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="inline-flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/75 transition-colors hover:border-ivory/60 hover:text-ivory"
              >
                {muted || volume === 0 ? (
                  <VolumeX aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <Volume2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setVolume(next);
                  setMuted(next === 0);
                }}
                aria-label="Volume"
                className="player-range hidden w-16 sm:block"
                style={{
                  background: `linear-gradient(to right, #F5F2EA ${volumePercent}%, rgba(245,242,234,0.22) ${volumePercent}%)`,
                }}
              />
            </div>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={fullscreen ? "Exit fullscreen" : "Play video in fullscreen"}
              className="inline-flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/75 transition-colors hover:border-ivory/60 hover:text-ivory"
            >
              {fullscreen ? (
                <Minimize aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Maximize aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
