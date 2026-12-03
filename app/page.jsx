import Hero from './home/Hero';
import NewYear from './home/NewYear';
import Blackout from './home/Blackout';
import Stays from './home/Stays';
import NightMap from './home/NightMap';
import Kitchen from './home/Kitchen';
import Sauna from './home/Sauna';
import { Activities, Reviews, Road } from './home/Rest';

export default function Home() {
  return (
    <main>
      <Hero />
      <NewYear />
      <Blackout />
      <Stays />
      <NightMap />
      <Kitchen />
      <Sauna />
      <Activities />
      <Reviews />
      <Road />
    </main>
  );
}
