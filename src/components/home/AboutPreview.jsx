import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const AboutPreview = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Image Grid */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-4">
                            <img
                                src="https://images.unsplash.com/photo-1599141703648-5c4c95a0dd13?q=80&w=1000&auto=format&fit=crop"
                                alt="Volunteer with dog"
                                className="rounded-2xl shadow-lg w-full h-64 object-cover transform translate-y-8"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1570018144715-43110363d70a?q=80&w=1000&auto=format&fit=crop"
                                alt="Cat rescue"
                                className="rounded-2xl shadow-lg w-full h-64 object-cover"
                            />
                        </div>
                        {/* Decorative blob or circle could go here */}
                    </div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2">
                        <span className="text-warm-red font-bold uppercase tracking-wider text-sm mb-2 block">About Us</span>
                        <h2 className="text-4xl font-bold text-slate-800 mb-6">We Are Their Voice, Their Hope, Their Future.</h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            Founded in 2015, Paws & Hope has been dedicated to rescuing abandoned, injured, and neglected animals. We provide medical care, rehabilitation, and unconditional love until they find their forever homes.
                        </p>

                        <div className="space-y-4 mb-8">
                            {[
                                "24/7 Emergency Rescue Service",
                                "Professional Veterinary Care",
                                "Rehabilitation & Training Programs",
                                "Community Awareness & Education"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center space-x-3 text-slate-700 font-medium">
                                    <CheckCircle className="w-5 h-5 text-warm-red flex-shrink-0" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>

                        <Link
                            to="/about"
                            className="inline-block bg-peach text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-warm-red hover:text-white transition-colors"
                        >
                            Learn More About Us
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutPreview;
