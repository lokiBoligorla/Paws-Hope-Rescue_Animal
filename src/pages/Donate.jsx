import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, Stethoscope, Utensils, CreditCard } from 'lucide-react';

const Donate = () => {
    const [amount, setAmount] = useState(500);
    const [customAmount, setCustomAmount] = useState('');

    const tiers = [100, 500, 1000, 2000, 5000];

    const handleCustomChange = (e) => {
        setCustomAmount(e.target.value);
        setAmount(Number(e.target.value));
    };

    const handleTierClick = (tier) => {
        setAmount(tier);
        setCustomAmount('');
    };

    return (
        <div className="pt-28 pb-20 bg-cream min-h-screen">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-warm-red font-bold uppercase tracking-wider text-sm mb-2 block">Your Help Matters</span>
                    <h1 className="text-5xl font-bold text-slate-800 mb-6">Every Contribution Saves a Life</h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        We rely 100% on donations from compassionate people like you. Your generosity provides food, shelter, and medical care to animals in desperate need.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start">

                    {/* Donation Form */}
                    <div className="w-full lg:w-2/3 bg-white rounded-3xl shadow-xl p-8 lg:p-12 border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                            <Heart className="w-64 h-64 text-warm-red fill-current" />
                        </div>

                        <h3 className="text-2xl font-bold text-slate-800 mb-6 relative z-10">Select Donation Amount</h3>

                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mb-8 relative z-10">
                            {tiers.map((tier) => (
                                <button
                                    key={tier}
                                    onClick={() => handleTierClick(tier)}
                                    className={`py-3 rounded-xl font-bold transition-all duration-200 border-2 ${amount === tier && !customAmount
                                            ? 'bg-warm-red text-white border-warm-red shadow-lg transform scale-105'
                                            : 'bg-white text-slate-600 border-slate-200 hover:border-warm-red hover:text-warm-red'
                                        }`}
                                >
                                    ₹{tier}
                                </button>
                            ))}
                        </div>

                        <div className="mb-8 relative z-10">
                            <label className="block text-slate-600 font-semibold mb-2">Or enter a custom amount</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                <input
                                    type="number"
                                    value={customAmount}
                                    onChange={handleCustomChange}
                                    placeholder="Enter amount"
                                    className="w-full pl-8 pr-4 py-4 rounded-xl border border-slate-200 focus:outline-none focus:border-warm-red focus:ring-1 focus:ring-warm-red text-lg font-bold text-slate-800 transition-all"
                                />
                            </div>
                        </div>

                        <button className="w-full bg-slate-800 text-white py-4 rounded-xl font-bold text-lg hover:bg-warm-red transition-colors shadow-lg flex items-center justify-center relative z-10">
                            <CreditCard className="mr-2 w-5 h-5" />
                            Donate ₹{amount || 0} Now
                        </button>
                        <p className="text-center text-slate-400 text-sm mt-4 relative z-10">Secure payment via Razorpay / Stripe</p>
                    </div>

                    {/* Sidebar / Impact Info */}
                    <div className="w-full lg:w-1/3 space-y-8">

                        {/* Goal Progress */}
                        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
                            <h4 className="font-bold text-slate-800 mb-4">Monthly Goal: Emergency Surgery Fund</h4>
                            <div className="w-full bg-slate-100 rounded-full h-4 mb-2 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "65%" }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    className="bg-warm-red h-full rounded-full"
                                />
                            </div>
                            <div className="flex justify-between text-sm font-medium">
                                <span className="text-warm-red">₹65,000 Raised</span>
                                <span className="text-slate-500">Goal: ₹1,00,000</span>
                            </div>
                        </div>

                        {/* Impact List */}
                        <div className="bg-peach/20 rounded-2xl p-6 border border-peach/30">
                            <h4 className="font-bold text-slate-800 mb-4">Your Donation Provides:</h4>
                            <ul className="space-y-4">
                                <li className="flex items-center space-x-3 text-slate-700">
                                    <div className="bg-white p-2 rounded-full text-warm-red shadow-sm">
                                        <Utensils className="w-4 h-4" />
                                    </div>
                                    <span><strong className="text-slate-900">₹500</strong> feeds a dog for 2 weeks</span>
                                </li>
                                <li className="flex items-center space-x-3 text-slate-700">
                                    <div className="bg-white p-2 rounded-full text-warm-red shadow-sm">
                                        <Stethoscope className="w-4 h-4" />
                                    </div>
                                    <span><strong className="text-slate-900">₹2000</strong> covers basic vaccinations</span>
                                </li>
                                <li className="flex items-center space-x-3 text-slate-700">
                                    <div className="bg-white p-2 rounded-full text-warm-red shadow-sm">
                                        <Shield className="w-4 h-4" />
                                    </div>
                                    <span><strong className="text-slate-900">₹5000</strong> supports emergency surgery</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Donate;
