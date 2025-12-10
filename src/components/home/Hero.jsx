import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';

const Hero = () => {
    return (
        <div className="relative h-screen w-full overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1450778869180-41d0601e14af?q=80&w=2070&auto=format&fit=crop")',
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative container mx-auto px-4 h-full flex items-center">
                <div className="max-w-2xl text-white pt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-warm-red/20 border border-warm-red/50 text-warm-red text-sm font-semibold mb-6 backdrop-blur-sm">
                            Non-Profit Organization
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                            Give a Paw, <br />
                            <span className="text-warm-red">Save a Life.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed max-w-lg">
                            We rescue, rehabilitate, and rehome abandoned animals. Your support gives them a second chance at happiness and a loving family.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                to="/adopt"
                                className="group bg-warm-red text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-warm-red/30 flex items-center justify-center"
                            >
                                Adopt a Pet
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to="/donate"
                                className="group bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center"
                            >
                                Make a Donation
                                <Heart className="ml-2 w-5 h-5 group-hover:fill-warm-red group-hover:text-warm-red transition-colors" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
