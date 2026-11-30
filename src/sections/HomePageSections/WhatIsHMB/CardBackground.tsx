import { useEffect, useRef } from 'react';

type CardBackgroundProps = {
  image: string;
  video: string;
  isActive: boolean;
  startTime?: number;
};

export function CardBackground({ image, video, isActive, startTime = 0 }: CardBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    const videoElement = videoRef.current;

    if (!videoElement) return;

    if (!isActive) {
      videoElement.pause();
      return;
    }

    let cancelled = false;

    const startPlayback = async () => {
      if (!hasStartedRef.current && startTime > 0) {
        if (videoElement.readyState < 1) {
          videoElement.load();
          await new Promise<void>((resolve) => {
            videoElement.addEventListener('loadedmetadata', () => resolve(), {
              once: true,
            });
            videoElement.addEventListener('error', () => resolve(), {
              once: true,
            });
          });
        }

        if (cancelled) return;

        if (videoElement.readyState < 1) return;

        videoElement.currentTime = startTime;
      }

      if (cancelled) return;

      hasStartedRef.current = true;

      try {
        await videoElement.play();
      } catch {
        // Autoplay may be blocked by the browser.
      }
    };

    void startPlayback();

    return () => {
      cancelled = true;
      videoElement.pause();
    };
  }, [isActive, startTime]);

  return (
    <div
      className="what-is-hmb-card-background"
      style={{ backgroundImage: `url(${image})` }}
      aria-hidden="true">
      <video
        ref={videoRef}
        className="what-is-hmb-card-video"
        poster={image}
        muted
        loop
        playsInline
        preload={startTime === 0 ? 'auto' : 'none'}>
        <source src={`${video}.av1.mp4`} type='video/mp4; codecs="av01.0.05M.10"' />
        <source src={`${video}.hevc.mp4`} type='video/mp4; codecs="hvc1.1.6.L93.B0"' />
        <source src={`${video}.mp4`} type='video/mp4; codecs="avc1.640028"' />
      </video>
    </div>
  );
}
