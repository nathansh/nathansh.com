import Hero from '@/components/Containers/Hero';
import Profile from '@/components/Containers/Profile';
import Experience from '@/components/Containers/Experience';
import Tools from '@/components/Containers/Tools';
import Portfolio from '@/components/Containers/Portfolio';
import Contact from '@/components/Containers/Contact';
import Footer from '@/components/Containers/Footer';
import ContactShortcuts from '@/components/Containers/ContactShortcuts';

const Home = () => {
  return (
    <main>
      <ContactShortcuts />
      <Hero />
      <Profile />
      <Experience />
      <Tools />
      <Portfolio />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
