import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Trusted from "../components/Trusted/Trusted";
import Built from "../components/Built/Built";
import Speed from "../components/Speed/Speed";
import VideoMarquee from "../components/VideoMarquee/VideoMarquee";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Trusted />
      <Built />
      <Speed />
      <VideoMarquee /> {/* ONLY ONCE */}
    </>
  );
};

export default Home;