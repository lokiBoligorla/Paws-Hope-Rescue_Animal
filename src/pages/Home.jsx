import Hero from '../components/home/Hero';
import ImpactCounters from '../components/home/ImpactCounters';
import AboutPreview from '../components/home/AboutPreview';
import PetGridPreview from '../components/home/PetGridPreview';
import Testimonials from '../components/home/Testimonials';

const Home = () => {
    return (
        <>
            <Hero />
            <ImpactCounters />
            <AboutPreview />
            <PetGridPreview />
            <Testimonials />
        </>
    );
};

export default Home;
