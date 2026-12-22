import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Voo from '@/components/Voo';
import Tipos from '@/components/Tipos';
import EraJato from '@/components/EraJato';
import Empresas from '@/components/Empresas';
import Historia from '@/components/Historia';
import Curiosidades from '@/components/Curiosidades';
import Final from '@/components/Final';
import Glow from '@/components/Glow';
import Revela from '@/components/Revela';

export default function Home() {
  return (
    <>
      <Nav />
      <Glow />
      <main>
        <Hero />
        <Voo />
        <Tipos />
        <EraJato />
        <Empresas />
        <Historia />
        <Curiosidades />
      </main>
      <Final />
      <Revela />
    </>
  );
}
