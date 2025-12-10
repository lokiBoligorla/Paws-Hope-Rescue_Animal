import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PetCard from '../PetCard';

const pets = [
    {
        id: 1,
        name: 'Bella',
        age: '2 Years',
        gender: 'Female',
        species: 'Dog',
        location: 'North Shelter',
        image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1000&auto=format&fit=crop',
        description: 'Energetic and loving Labrador Retriever mix looking for an active family.',
    },
    {
        id: 2,
        name: 'Oliver',
        age: '8 Months',
        gender: 'Male',
        species: 'Cat',
        location: 'Main Center',
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1000&auto=format&fit=crop',
        description: 'Playful tabby kitten who loves to chase feather toys and cuddle.',
    },
    {
        id: 3,
        name: 'Max',
        age: '4 Years',
        gender: 'Male',
        species: 'Dog',
        location: 'Rescue Haven',
        image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1000&auto=format&fit=crop',
        description: 'Gentle giant Golden Retriever who is great with kids and other pets.',
    },
];

const PetGridPreview = () => {
    return (
        <section className="py-20 bg-cream">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <span className="text-warm-red font-bold uppercase tracking-wider text-sm mb-2 block">Adopt a Friend</span>
                        <h2 className="text-4xl font-bold text-slate-800">Waiting for Love</h2>
                    </div>
                    <Link
                        to="/adopt"
                        className="hidden md:flex items-center font-bold text-warm-red hover:text-slate-800 transition-colors"
                    >
                        View All Pets <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pets.map((pet) => (
                        <PetCard key={pet.id} pet={pet} />
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link
                        to="/adopt"
                        className="inline-flex items-center font-bold text-warm-red hover:text-slate-800 transition-colors"
                    >
                        View All Pets <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default PetGridPreview;
