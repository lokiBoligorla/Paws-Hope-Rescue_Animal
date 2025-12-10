import { motion } from 'framer-motion';
import { Home, Users, Heart, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';

const CounterItem = ({ icon, end, label, suffix = "" }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Simple verification increment logic for demo visual
        // In production, use a library or IntersectionObserver to start counting
        let start = 0;
        const duration = 2000;
        const increment = end / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [end]);

    return (
        <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
            <div className="inline-flex p-4 rounded-full bg-peach/30 text-warm-red mb-4">
                {icon}
            </div>
            <div className="text-4xl font-bold text-slate-800 mb-2">
                {count}{suffix}
            </div>
            <div className="text-slate-500 font-medium uppercase tracking-wide text-sm">
                {label}
            </div>
        </div>
    );
};

const ImpactCounters = () => {
    return (
        <section className="py-20 bg-cream">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <CounterItem
                        icon={<Home className="w-8 h-8" />}
                        end={1250}
                        label="Animals Rescued"
                        suffix="+"
                    />
                    <CounterItem
                        icon={<Heart className="w-8 h-8" />}
                        end={850}
                        label="Adoptions"
                        suffix=""
                    />
                    <CounterItem
                        icon={<Users className="w-8 h-8" />}
                        end={40}
                        label="Volunteers"
                        suffix="+"
                    />
                    <CounterItem
                        icon={<Calendar className="w-8 h-8" />}
                        end={5}
                        label="Years Serving"
                        suffix="+"
                    />
                </div>
            </div>
        </section>
    );
};

export default ImpactCounters;
