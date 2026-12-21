"use client";

import { useEffect, useRef } from "react";

const PLAYBACK_RATE = 0.9;

export function TeaserBackgroundVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const applyPlayback = () => {
      video.loop = true;
      video.defaultPlaybackRate = PLAYBACK_RATE;
      video.playbackRate = PLAYBACK_RATE;
    };

    const restart = () => {
      applyPlayback();
      video.currentTime = 0;
      void video.play();
    };

    applyPlayback();
    video.addEventListener("loadedmetadata", applyPlayback);
    video.addEventListener("play", applyPlayback);
    video.addEventListener("ended", restart);
    void video.play().catch(() => {});

    return () => {
      video.removeEventListener("loadedmetadata", applyPlayback);
      video.removeEventListener("play", applyPlayback);
      video.removeEventListener("ended", restart);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full scale-110 object-cover object-center blur-[32px] min-[850px]:origin-top min-[850px]:object-[center_20%]"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
    >
      <source src="/video/flower-petals.mp4" type="video/mp4" />
    </video>
  );
}
