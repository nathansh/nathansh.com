import GradientDefs from '@/components/UI/GradientDefs';
import Shell from '@/components/Layout/Shell';
import GridSpotlight from '@/components/Layout/GridSpotlight';
import SectionScroller from '@/components/Layout/SectionScroller';
import TopBar from '@/components/Containers/TopBar';
import Hero from '@/components/Containers/Hero';
import Delivery from '@/components/Containers/Delivery';
import Timeline from '@/components/Containers/Timeline';
import Experience from '@/components/Containers/Experience';
import Tools from '@/components/Containers/Tools';
import Portfolio from '@/components/Containers/Portfolio';
import Contact from '@/components/Containers/Contact';
import Footer from '@/components/Containers/Footer';

const Home = () => {
  return (
    <>
      <GradientDefs />
      <Shell>
        <TopBar />
        <main>
          <Hero />
          <Delivery />
          <Timeline />
          <Experience />
          <Tools />
          <Portfolio />
          <Contact />
        </main>
        <Footer />
      </Shell>
      <GridSpotlight />
      <SectionScroller />
    </>
  );
};

export default Home;
