import React from 'react';
import HeroSlider from './Components/HeroSlider';
import CategorySlider from './CategorySlider';
import NewsletterPopup from './NewsletterDemo';
import Adblock from './Adblock';
import Prod from './Prod';
import { Feather } from 'lucide-react';
import FeaturedCollection from './FeaturedCollaction';
const Body = () => {
  return (
    <main>
        <NewsletterPopup/>
      <CategorySlider/>
      <Adblock/>
      <Prod/>
      <FeaturedCollection/>
    </main>
  );
};
export default Body;