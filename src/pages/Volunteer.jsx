import { Link } from 'react-router-dom';
import { Users, Heart, Calendar } from 'lucide-react';

const Volunteer = () => {
    return (
        <div className="pt-28 pb-20 bg-cream min-h-screen">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-5xl font-bold text-slate-800 mb-6">Join Our Pack</h1>
                <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
                    We are always looking for passionate individuals to help us with rescues, events, and shelter operations.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <Heart className="w-12 h-12 text-warm-red mx-auto mb-4" />
                        <h3 className="text-xl font-bold mb-2">Foster Care</h3>
                        <p className="text-slate-600">Open your home to a recovering animal.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <Users className="w-12 h-12 text-warm-red mx-auto mb-4" />
                        <h3 className="text-xl font-bold mb-2">Shelter Help</h3>
                        <p className="text-slate-600">Assist with cleaning, feeding, and walking.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <Calendar className="w-12 h-12 text-warm-red mx-auto mb-4" />
                        <h3 className="text-xl font-bold mb-2">Events</h3>
                        <p className="text-slate-600">Represent us at adoption drives and fundraisers.</p>
                    </div>
                </div>

                <Link
                    to="/contact"
                    className="bg-slate-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-warm-red transition-colors inline-block"
                >
                    Apply to Volunteer
                </Link>
            </div>
        </div>
    );
};

export default Volunteer;
