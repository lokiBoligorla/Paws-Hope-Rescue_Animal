import { Upload, MapPin, Camera, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

const Report = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // Logic to send data to backend would go here
    };

    if (submitted) {
        return (
            <div className="pt-28 pb-20 bg-cream min-h-screen flex items-center justify-center">
                <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-lg mx-4">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <AlertTriangle className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">Report Submitted</h2>
                    <p className="text-slate-600 mb-8">
                        Thank you for being a hero! Our rescue team has received your report and will dispatch a unit to the location shortly.
                    </p>
                    <button
                        onClick={() => setSubmitted(false)}
                        className="bg-slate-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-warm-red transition-colors"
                    >
                        Report Another Case
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-28 pb-20 bg-cream min-h-screen">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center p-3 bg-red-100 text-red-600 rounded-full mb-6">
                        <AlertTriangle className="w-6 h-6 mr-2" />
                        <span className="font-bold">Emergency Rescue Service</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">Report an Animal in Distress</h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Please provide as much detail as possible to help our team locate and treat the animal quickly.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                    <div className="bg-slate-50 p-6 border-b border-slate-100 flex items-center text-sm text-slate-500">
                        <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                        Live Rescue Dispatch System Active
                    </div>

                    <form className="p-8 md:p-12 space-y-8" onSubmit={handleSubmit}>

                        {/* Location */}
                        <div>
                            <label className="block text-slate-800 font-bold text-lg mb-4 flex items-center">
                                <MapPin className="w-5 h-5 mr-2 text-warm-red" />
                                Location Details
                            </label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input required type="text" placeholder="Street Address / Landmark" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red" />
                                <input required type="text" placeholder="City / Area" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red" />
                            </div>
                            <div className="mt-4 h-48 bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 font-medium hover:bg-slate-50 cursor-pointer transition-colors">
                                <MapPin className="w-6 h-6 mr-2" />
                                Click to Pin Location on Map
                            </div>
                        </div>

                        {/* Animal Info */}
                        <div>
                            <label className="block text-slate-800 font-bold text-lg mb-4 flex items-center">
                                <Camera className="w-5 h-5 mr-2 text-warm-red" />
                                Animal Condition
                            </label>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-slate-600 font-semibold mb-2 text-sm">Animal Type</label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red bg-white">
                                        <option>Dog</option>
                                        <option>Cat</option>
                                        <option>Bird</option>
                                        <option>Other / Unknown</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-slate-600 font-semibold mb-2 text-sm">Severity</label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red bg-white">
                                        <option>Critical (Bleeding, Unconscious)</option>
                                        <option>Serious (Limping, Visible Wounds)</option>
                                        <option>Moderate (Skin Issues, Malnourished)</option>
                                        <option>Unknown</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-slate-600 font-semibold mb-2 text-sm">Description</label>
                                <textarea rows="3" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red" placeholder="Describe the animal's condition and behavior..."></textarea>
                            </div>

                            <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
                                <Upload className="w-10 h-10 text-slate-400 mx-auto mb-4 group-hover:text-warm-red transition-colors" />
                                <p className="text-slate-800 font-semibold">Upload Photos</p>
                                <p className="text-slate-500 text-sm">JPG, PNG up to 10MB</p>
                            </div>
                        </div>

                        {/* Reporter Info */}
                        <div>
                            <label className="block text-slate-800 font-bold text-lg mb-4">Your Contact Info</label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input required type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red" />
                                <input required type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red" />
                            </div>
                            <p className="text-slate-500 text-sm mt-2">We will only contact you if we need help locating the animal.</p>
                        </div>

                        <button className="w-full bg-warm-red text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl shadow-warm-red/20 transform hover:-translate-y-1">
                            Submit Report
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Report;
