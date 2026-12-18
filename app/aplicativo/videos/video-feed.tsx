"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, Play } from "lucide-react";
import { appVideos, type AppVideo } from "../video-data";
import styles from "./video-feed.module.css";

function embedUrl(video: AppVideo) {
  return video.platform === "tiktok"
    ? `https://www.tiktok.com/player/v1/${video.id}?description=0&music_info=0&autoplay=1&muted=1`
    : `https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1&playsinline=1&rel=0`;
}

export function VideoFeed() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  function moveTo(index: number) {
    const viewport = viewportRef.current;
    if (!viewport || index < 0 || index >= appVideos.length) return;
    viewport.scrollTo({ top: index * viewport.clientHeight, behavior: "smooth" });
  }

  function updateActiveIndex() {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const index = Math.min(appVideos.length - 1, Math.max(0, Math.round(viewport.scrollTop / viewport.clientHeight)));
    if (index !== activeIndex) {
      setActiveIndex(index);
      setPlayingIndex(null);
    }
  }

  return (
    <div className={styles.feed}>
      <div className={styles.viewport} ref={viewportRef} onScroll={updateActiveIndex} role="region" aria-roledescription="sequência de vídeos" aria-label="Vídeos de kvass" tabIndex={0}>
        {appVideos.map((video, index) => (
          <section className={styles.slide} key={video.id} aria-label={`Vídeo ${index + 1} de ${appVideos.length}: ${video.title}`}>
            <Image className={styles.poster} src={video.poster} alt="" fill sizes="(max-width: 390px) 100vw, 390px" preload={index === 0} />
            <div className={styles.shade} aria-hidden="true" />
            {activeIndex === index && playingIndex === index && (
              <iframe
                className={styles.player}
                src={embedUrl(video)}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
            {activeIndex === index && playingIndex !== index && (
              <button className={styles.playButton} type="button" onClick={() => setPlayingIndex(index)} aria-label={`Reproduzir ${video.title} dentro do aplicativo`}>
                <Play size={28} fill="currentColor" aria-hidden="true" />
              </button>
            )}
            {activeIndex !== index && <span className={styles.playMark} aria-hidden="true"><Play size={28} fill="currentColor" /></span>}
            <div className={styles.caption}>
              <h2>{video.title}</h2>
              <p>{video.creator}</p>
            </div>
            <div className={styles.touchLane} aria-hidden="true" />
          </section>
        ))}
      </div>

      <div className={styles.topBar} aria-hidden="true">
        <strong>Vídeos</strong>
        <span>{activeIndex + 1} / {appVideos.length}</span>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={() => moveTo(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Vídeo anterior"><ChevronUp size={22} aria-hidden="true" /></button>
        <button type="button" onClick={() => moveTo(activeIndex + 1)} disabled={activeIndex === appVideos.length - 1} aria-label="Próximo vídeo"><ChevronDown size={22} aria-hidden="true" /></button>
      </div>
      <span className={styles.swipeHint} aria-hidden="true">Arraste para ver o próximo</span>
    </div>
  );
}
