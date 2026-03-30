import VideoCard from "./VideoCard";

const videos = [
  { src: "/video.mp4", caption: "impress anybody" },
  { src: "/newone.mp4", caption: "grow faster" },
  { src: "/other.mp4", caption: "create content" },
  { src: "/last.mp4", caption: "AI powered" },
];

const VideoMarquee = () => {
  return (
    <section className="video-section">

      {/* HEADER */}
      <div className="video-header">
        

       
        
      </div>

      {/* MARQUEE */}
      <div className="marquee-container">
        <div className="marquee-track">
          {videos.map((video, index) => (
            <VideoCard
              key={`first-${index}`}
              src={video.src}
              caption={video.caption}
            />
          ))}

          {/* CLONE FOR LOOP */}
          {videos.map((video, index) => (
            <VideoCard
              key={`second-${index}`}
              src={video.src}
              caption={video.caption}
            />
          ))}
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .video-section {
          padding: 80px 0;
          background: #fff;
          overflow: hidden;
        }

        .video-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 100px;
          margin-bottom: 40px;
        }

        .video-header h1 {
          font-size: 40px;
          font-weight: 500;
        }

        .cta {
          background: #111;
          color: #fff;
          padding: 12px 26px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
        }

        .marquee-container {
          overflow: hidden;
          width: 100%;
        }

        .marquee-track {
          display: flex;
          gap: 30px;
          width: max-content;
          animation: scroll 30s linear infinite;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
};

export default VideoMarquee;