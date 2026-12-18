"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import { appVideoGroups, type AppVideo } from "./video-data";
import styles from "./video-gallery.module.css";

function embedUrl(video: AppVideo) {
  return video.platform === "tiktok"
    ? `https://www.tiktok.com/player/v1/${video.id}?description=1&music_info=1&autoplay=0`
    : `https://www.youtube.com/embed/${video.id}?playsinline=1&rel=0`;
}

function VideoRail({
  title,
  videos,
  activeVideoId,
  onSelect,
}: {
  title: string;
  videos: readonly AppVideo[];
  activeVideoId: string | null;
  onSelect: (id: string | null) => void;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollBy({ left: direction * viewport.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section className={styles.rail} aria-label={title}>
      <div className={styles.railHeading}>
        <div>
          <h3>{title}</h3>
          <p>{videos.length} vídeos</p>
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={() => scroll(-1)} aria-label={`Vídeo anterior em ${title}`}><ArrowLeft size={18} aria-hidden="true" /></button>
          <button type="button" onClick={() => scroll(1)} aria-label={`Próximo vídeo em ${title}`}><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
      <div className={styles.viewport} ref={viewportRef} role="region" aria-roledescription="carrossel" aria-label={`Vídeos do ${title}`} tabIndex={0}>
        <div className={styles.track}>
          {videos.map((video, index) => {
            const active = activeVideoId === video.id;
            return (
              <article className={styles.card} key={video.id}>
                <div className={styles.player}>
                  {active ? (
                    <iframe
                      src={embedUrl(video)}
                      title={`${video.title} no ${title}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  ) : (
                    <button
                      className={`${styles.loadButton} ${video.platform === "youtube" ? styles.youtubePreview : styles.tiktokPreview}`}
                      type="button"
                      onClick={() => onSelect(video.id)}
                      aria-label={`Abrir ${video.title} dentro do aplicativo`}
                    >
                      <span className={styles.platform}>{video.platform === "youtube" ? "YOUTUBE SHORTS" : "TIKTOK"}</span>
                      <span className={styles.playDisc}><Play size={30} fill="currentColor" aria-hidden="true" /></span>
                      <span className={styles.loadLabel}>Abrir vídeo aqui</span>
                    </button>
                  )}
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.position}>{String(index + 1).padStart(2, "0")} / {String(videos.length).padStart(2, "0")}</span>
                  <h4>{video.title}</h4>
                  <p>{video.creator}</p>
                  {active && <button className={styles.closeButton} type="button" onClick={() => onSelect(null)} aria-label={`Fechar ${video.title}`}><X size={13} aria-hidden="true" /> Fechar</button>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function VideoGallery() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  return (
    <div className={styles.gallery}>
      {appVideoGroups.map((group) => (
        <VideoRail
          key={group.id}
          title={group.title}
          videos={group.videos}
          activeVideoId={activeVideoId}
          onSelect={setActiveVideoId}
        />
      ))}
    </div>
  );
}
