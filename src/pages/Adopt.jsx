import { useState, useMemo } from 'react';
import { Search, Filter, Dog, Cat, Bird } from 'lucide-react';
import PetCard from '../components/PetCard';
import { motion } from 'framer-motion';

// Mock Data
const ALL_PETS = [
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
    {
        id: 4,
        name: 'Luna',
        age: '1 Year',
        gender: 'Female',
        species: 'Cat',
        location: 'South City Shelter',
        image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=1000&auto=format&fit=crop',
        description: 'Shy but sweet calico looking for a quiet home to blossom in.',
    },
    {
        id: 5,
        name: 'Charlie',
        age: '3 Years',
        gender: 'Male',
        species: 'Dog',
        location: 'West Wing',
        image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=1000&auto=format&fit=crop',
        description: 'Friendly beagle mix who loves long walks and belly rubs.',
    },
    {
        id: 6,
        name: 'Rocky',
        age: '5 Years',
        gender: 'Male',
        species: 'Dog',
        location: 'Main Center',
        image: 'https://images.unsplash.com/photo-1560743641-38ffd96728b8?q=80&w=1000&auto=format&fit=crop',
        description: 'Protective and loyal German Shepherd looking for an experienced owner.',
    },
    {
        id: 7,
        name: 'Milo',
        age: '2 Months',
        gender: 'Male',
        species: 'Cat',
        location: 'Foster Home',
        image: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=1000&auto=format&fit=crop',
        description: 'Tiny ginger kitten full of energy and purrs.',
    },
    {
        id: 8,
        name: 'Coco',
        age: '4 Years',
        gender: 'Female',
        species: 'Rabbit',
        location: 'Small Animal Unit',
        image: 'https://images.unsplash.com/photo-1585110396067-c1d6e27b497d?q=80&w=1000&auto=format&fit=crop',
        description: 'Fluffy bunny who loves fresh greens and hopping around a safe yard.',
    },
];

const Adopt = () => {
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');

    const filteredPets = useMemo(() => {
        return ALL_PETS.filter((pet) => {
            const matchesFilter = filter === 'All' || pet.species === filter;
            const matchesSearch = pet.name.toLowerCase().includes(search.toLowerCase()) ||
                pet.species.toLowerCase().includes(search.toLowerCase()) ||
                pet.description.toLowerCase().includes(search.toLowerCase());
            return matchesFilter && matchesSearch;
        });
    }, [filter, search]);

    return (
        <div className="pt-28 pb-20 bg-cream min-h-screen">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold text-slate-800 mb-4">Find Your New Best Friend</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Browse our adoptable pets and give them the loving home they deserve.
                    </p>
                </div>

                {/* Filters & Search */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-12 flex flex-col md:flex-row justify-between items-center gap-6">

                    {/* Filter Buttons */}
                    <div className="flex space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                        {['All', 'Dog', 'Cat', 'Rabbit'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-6 py-2 rounded-full font-semibold transition-colors whitespace-nowrap ${filter === type
                                    ? 'bg-slate-800 text-white'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>

                    {/* Search Bar */}
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by name, species..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-full border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red transition-all"
                        />
                    </div>
                </div>

                {/* Grid */}
                {filteredPets.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredPets.map((pet) => (
                            <motion.div
                                key={pet.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                <PetCard pet={pet} />
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h3 className="text-2xl font-bold text-slate-400">No pets found matching your criteria.</h3>
                        <button
                            onClick={() => { setFilter('All'); setSearch('') }}
                            className="mt-4 text-warm-red hover:underline font-semibold"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Adopt;
