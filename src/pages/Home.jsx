import Hero from '../components/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
import FeaturedGames from '../components/FeaturedGames.jsx';
import Features from '../components/Features.jsx';
import Categories from '../components/Categories.jsx';
import CTA from '../components/CTA.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedGames />
      <Features />
      <Categories />
      <CTA />
    </>
  );
}
