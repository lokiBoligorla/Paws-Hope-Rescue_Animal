import { Link } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';

const PetCard = ({ pet }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-slate-100">
            {/* Image Container */}
            <div className="relative h-64 overflow-hidden">
                <img
                    src={pet.image}
                    alt={pet.name}
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1000&auto=format&fit=crop'; }} // Fallback dog image
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm">
                    <Heart className="w-5 h-5 text-warm-red" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <p className="text-white font-semibold flex items-center">
                        <MapPin className="w-4 h-4 mr-1 text-warm-red" />
                        {pet.location || "Rescue Center"}
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-slate-800">{pet.name}</h3>
                    <span className="bg-peach/30 text-warm-red px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                        {pet.species}
                    </span>
                </div>

                <div className="flex items-center space-x-4 text-slate-500 text-sm mb-4">
                    <span>{pet.age}</span>
                    <span>•</span>
                    <span>{pet.gender}</span>
                </div>

                <p className="text-slate-600 mb-6 line-clamp-2">
                    {pet.description || "A lovely companion waiting for a forever home."}
                </p>

                <Link
                    to={`/adopt/${pet.id}`}
                    className="block w-full text-center bg-slate-800 text-white py-3 rounded-xl font-semibold hover:bg-warm-red transition-colors"
                >
                    Meet {pet.name}
                </Link>
            </div>
        </div>
    );
};

export default PetCard;
