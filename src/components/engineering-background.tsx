import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EngineeringBackground({
  videoUrl,
  posterUrl,
}: {
  videoUrl: string;
  posterUrl: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setEnabled(!preference.matches);
      if (preference.matches) setPlaying(false);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  async function togglePlayback() {
    if (!enabled) {
      setEnabled(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.pause();
    else {
      try {
        await video.play();
      } catch {
        setPlaying(false);
      }
    }
  }

  return (
    <>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={posterUrl}
          alt=""
          width={1280}
          height={720}
          fetchPriority="high"
          className="size-full object-cover object-right"
        />
        {enabled && !failed && (
          <video
            ref={videoRef}
            data-testid="engineering-background-video"
            src={videoUrl}
            poster={posterUrl}
            autoPlay
            muted
            loop
            playsInline
            tabIndex={-1}
            className="absolute inset-0 size-full object-cover object-right"
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => {
              setFailed(true);
              setPlaying(false);
            }}
          />
        )}
        <div className="engineering-veil absolute inset-0" />
      </div>
      <div className="absolute bottom-5 right-5 z-10 flex items-center gap-3 sm:right-8">
        <span className="hidden font-mono text-[10px] uppercase tracking-widest text-panel-muted sm:block">
          AI-generated engineering scene
        </span>
        {!failed && (
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-panel-line bg-panel/85 text-panel-foreground hover:bg-panel hover:text-panel-foreground"
            onClick={() => void togglePlayback()}
            aria-label={playing ? "Pause background video" : "Play background video"}
          >
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {playing ? "Pause motion" : "Play motion"}
          </Button>
        )}
      </div>
    </>
  );
}
