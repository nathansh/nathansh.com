import Hero from '@/components/Containers/Hero';
import Profile from '@/components/Containers/Profile';
import Experience from '@/components/Containers/Experience';
import Tools from '@/components/Containers/Tools';
import Contact from '@/components/Containers/Contact';
import Footer from '@/components/Containers/Footer';

const Home = () => {
  return (
    <main>
      <Hero />
      <Profile />
      <Experience />
      <Tools />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
