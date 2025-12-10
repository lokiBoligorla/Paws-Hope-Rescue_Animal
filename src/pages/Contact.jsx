import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-28 pb-20 bg-cream min-h-screen">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-slate-800 mb-4">Get in Touch</h1>
                    <p className="text-xl text-slate-600">
                        Have questions or want to volunteer? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

                    {/* Contact Info & Map */}
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                            <h3 className="text-2xl font-bold text-slate-800 mb-6">Contact Information</h3>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-peach/30 p-3 rounded-full text-warm-red">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">Visit Us</h4>
                                        <p className="text-slate-600">123 Animal Rescue Lane, Kindness City, KC 54321</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="bg-peach/30 p-3 rounded-full text-warm-red">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">Call Us</h4>
                                        <p className="text-slate-600">+91 98765 43210</p>
                                        <p className="text-sm text-slate-500">Mon-Fri, 9am - 6pm</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="bg-peach/30 p-3 rounded-full text-warm-red">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">Email Us</h4>
                                        <p className="text-slate-600">hello@pawshope.org</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Embed Placeholder */}
                        <div className="bg-slate-200 rounded-3xl h-64 w-full overflow-hidden relative">
                            <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-bold">
                                Interactive Google Map Area
                            </div>
                            {/* Actual iframe would go here */}
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 lg:p-10 rounded-3xl shadow-xl border border-slate-100">
                        <h3 className="text-2xl font-bold text-slate-800 mb-6">Send us a Message</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-slate-700 font-semibold mb-2">Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red" placeholder="Your Name" />
                                </div>
                                <div>
                                    <label className="block text-slate-700 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red" placeholder="your@email.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-slate-700 font-semibold mb-2">Subject</label>
                                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red bg-white">
                                    <option>General Inquiry</option>
                                    <option>Adoption</option>
                                    <option>Volunteering</option>
                                    <option>Donation</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-slate-700 font-semibold mb-2">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red" placeholder="How can we help?"></textarea>
                            </div>
                            <button className="w-full bg-warm-red text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-colors shadow-lg flex items-center justify-center">
                                Send Message <Send className="ml-2 w-5 h-5" />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
