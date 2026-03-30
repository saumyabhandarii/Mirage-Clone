import { useRef } from "react";

interface Props {
  src: string;
  caption?: string;
}

const VideoCard = ({ src, caption }: Props) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleEnter = () => {
    videoRef.current?.play().catch(() => {});
  };

  const handleLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className="video-card"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        className="video"
      />

      {caption && <div className="caption">{caption}</div>}

      <style>{`
        .video-card {
          width: 260px;
          height: 460px;
          border-radius: 20px;
          overflow: hidden;
          flex-shrink: 0;
          position: relative;
          cursor: pointer;
          transition: transform 0.4s ease;
        }

        .video-card:hover {
          transform: scale(1.05);
        }

        .video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .caption {
          position: absolute;
          bottom: 16px;
          left: 50%;
          transform: translateX(-50%);
          background: white;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 13px;
        }
      `}</style>
    </div>
  );
};

export default VideoCard;