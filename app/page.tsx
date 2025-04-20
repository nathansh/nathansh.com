import Hero from '@/components/Containers/Hero';
import Profile from '@/components/Containers/Profile';

export default function Home() {
  return (
    <main>
      <Hero />
      <Profile />
    </main>
  );
}

Home.displayName = 'Home';
