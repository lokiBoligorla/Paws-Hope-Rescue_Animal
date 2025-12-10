import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Adopter",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1000&auto=format&fit=crop",
        quote: "Adopting Luna was the best decision of my life. The team at Paws & Hope made the process so smooth and supportive. Luna completes our family!",
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Volunteer",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop",
        quote: "I've been volunteering here for 2 years. Seeing the transformation of these animals from scared to loved is indescribable. Truly a dedicated team.",
    },
    {
        id: 3,
        name: "Emily & David",
        role: "Regular Donors",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
        quote: "We support Paws & Hope because of their transparency and genuine love for animals. Every dollar goes towards making a difference.",
    },
];

const Testimonials = () => {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    // Auto-advance
    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                {/* Abstract pattern could go here */}
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-warm-red font-bold uppercase tracking-wider text-sm mb-2 block">Testimonials</span>
                    <h2 className="text-4xl font-bold">Stories of Love & Hope</h2>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    <div className="absolute -top-10 left-10 md:-left-10 text-slate-800 opacity-20">
                        <Quote className="w-32 h-32 fill-current" />
                    </div>

                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5 }}
                            className="text-center px-8"
                        >
                            <p className="text-2xl md:text-3xl font-light italic leading-relaxed mb-10 text-slate-300">
                                "{testimonials[current].quote}"
                            </p>

                            <div className="flex flex-col items-center justify-center">
                                <img
                                    src={testimonials[current].image}
                                    alt={testimonials[current].name}
                                    className="w-16 h-16 rounded-full border-2 border-warm-red mb-4 object-cover"
                                />
                                <h4 className="text-xl font-bold">{testimonials[current].name}</h4>
                                <p className="text-warm-red text-sm font-medium">{testimonials[current].role}</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Controls */}
                    <div className="flex justify-center mt-12 space-x-4">
                        <button onClick={prev} className="p-2 rounded-full bg-slate-800 hover:bg-warm-red transition-colors">
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button onClick={next} className="p-2 rounded-full bg-slate-800 hover:bg-warm-red transition-colors">
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
