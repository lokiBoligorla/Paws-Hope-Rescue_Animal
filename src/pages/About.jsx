import { motion } from 'framer-motion';
import { Award, Users, Heart } from 'lucide-react';

const TeamMember = ({ name, role, img }) => (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-slate-100 text-center">
        <img src={img} alt={name} className="w-full h-64 object-cover" />
        <div className="p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-1">{name}</h3>
            <p className="text-warm-red font-medium text-sm uppercase tracking-wide">{role}</p>
        </div>
    </div>
);

const About = () => {
    return (
        <div className="pt-28 pb-20 bg-cream min-h-screen">
            <div className="container mx-auto px-4">

                {/* Mission / Vision */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <span className="text-warm-red font-bold uppercase tracking-wider text-sm mb-2 block">Our Story</span>
                    <h1 className="text-5xl font-bold text-slate-800 mb-8">Compassion in Action</h1>
                    <p className="text-xl text-slate-600 leading-relaxed mb-12">
                        Paws & Hope was born from a simple belief: that every animal deserves a life free from pain and filled with love. Since 2015, we have been working tirelessly to rescue, rehabilitate, and rehome animals in need across the region.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <Heart className="w-10 h-10 text-warm-red mb-4" />
                            <h3 className="text-xl font-bold mb-2">Our Mission</h3>
                            <p className="text-slate-600">To end animal suffering through rescue, medical care, and education.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <Users className="w-10 h-10 text-warm-red mb-4" />
                            <h3 className="text-xl font-bold mb-2">Our Community</h3>
                            <p className="text-slate-600">Building a network of fosters, volunteers, and donors united by love.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <Award className="w-10 h-10 text-warm-red mb-4" />
                            <h3 className="text-xl font-bold mb-2">Our Impact</h3>
                            <p className="text-slate-600">recognized for excellence in animal welfare and transparency.</p>
                        </div>
                    </div>
                </div>

                {/* Timeline / Journey (Simplified) */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-800 text-center mb-12">Our Journey</h2>
                    <div className="space-y-8 max-w-3xl mx-auto relative border-l-2 border-warm-red/30 pl-8 ml-4 md:ml-auto md:mr-auto">
                        <div className="relative">
                            <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-warm-red border-4 border-cream"></span>
                            <h3 className="text-xl font-bold text-slate-800">2015 - The Beginning</h3>
                            <p className="text-slate-600 mt-2">Started in a small garage with just 3 volunteers and a dream.</p>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-warm-red border-4 border-cream"></span>
                            <h3 className="text-xl font-bold text-slate-800">2018 - First Shelter Opened</h3>
                            <p className="text-slate-600 mt-2">Opened our first dedicated facility capable of housing 50 animals.</p>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-warm-red border-4 border-cream"></span>
                            <h3 className="text-xl font-bold text-slate-800">2023 - 1000th Rescue</h3>
                            <p className="text-slate-600 mt-2">Celebrated a major milestone with the adoption of "Hope", our 1000th rescue.</p>
                        </div>
                    </div>
                </div>

                {/* Team */}
                <div>
                    <h2 className="text-3xl font-bold text-slate-800 text-center mb-12">Meet the Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <TeamMember name="Dr. Anjali Sharma" role="Founder & Veterinarian" img="https://images.unsplash.com/photo-1559839734-2b71ea86b48e?q=80&w=1000&auto=format&fit=crop" />
                        <TeamMember name="Rajesh Kumar" role="Operations Manager" img="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop" />
                        <TeamMember name="Sarah Jenkins" role="Adoption Coordinator" img="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" />
                        <TeamMember name="Mike Ross" role="Lead Rescuer" img="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
