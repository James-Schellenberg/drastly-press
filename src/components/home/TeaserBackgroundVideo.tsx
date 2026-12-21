"use client";

import { useEffect, useRef, useState } from "react";

const PLAYBACK_RATE = 0.9;
const MEDIA_CLASS =
  "absolute inset-0 h-full w-full scale-110 object-cover object-center blur-[20px] min-[850px]:origin-top min-[850px]:object-[center_20%]";

export function TeaserBackgroundVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const prepare = () => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.loop = true;
      video.defaultPlaybackRate = PLAYBACK_RATE;
      video.playbackRate = PLAYBACK_RATE;
    };

    const markPlaying = () => {
      if (!video.paused) setPlaying(true);
    };

    const tryPlay = () => {
      prepare();
      if (video.paused) {
        void video.play().then(markPlaying).catch(() => {});
      } else {
        markPlaying();
      }
    };

    const restart = () => {
      prepare();
      video.currentTime = 0;
      void video.play().then(markPlaying).catch(() => {});
    };

    prepare();
    tryPlay();
    video.addEventListener("loadedmetadata", tryPlay);
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("playing", markPlaying);
    video.addEventListener("ended", restart);
    document.addEventListener("visibilitychange", tryPlay);
    window.addEventListener("touchstart", tryPlay, { passive: true });
    window.addEventListener("pointerdown", tryPlay);

    return () => {
      video.removeEventListener("loadedmetadata", tryPlay);
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("playing", markPlaying);
      video.removeEventListener("ended", restart);
      document.removeEventListener("visibilitychange", tryPlay);
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("pointerdown", tryPlay);
    };
  }, []);

  return (
    <>
      <img
        src="/video/flower-petals.jpg"
        alt=""
        className={MEDIA_CLASS}
      />
      <video
        ref={ref}
        className={`${MEDIA_CLASS} transition-opacity duration-500 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/video/flower-petals.jpg"
        disablePictureInPicture
        controls={false}
      >
        <source src="/video/flower-petals.mp4" type="video/mp4" />
      </video>
    </>
  );
}
