import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Process from '@/components/Process';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Legacy from '@/components/Legacy';

export default function Home() {
    return (
        <>
            <Hero />
            <Services />
            <Process />
            <Projects />
            <Legacy />
            <Team />
            <Testimonials />
            <Contact />
        </>
    );
}
