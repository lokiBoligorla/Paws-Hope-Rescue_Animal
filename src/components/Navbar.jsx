import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Adopt', path: '/adopt' },
        { name: 'Stories', path: '/stories' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav
            className={twMerge(
                'fixed top-0 left-0 w-full z-50 transition-all duration-300',
                scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
            )}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-slate-800">
                    <Heart className="w-8 h-8 text-warm-red fill-warm-red" />
                    <span className="tracking-tight">Paws & <span className="text-warm-red">Hope</span></span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={clsx(
                                'font-medium transition-colors duration-200 hover:text-warm-red',
                                location.pathname === link.path ? 'text-warm-red' : 'text-slate-600'
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/donate"
                        className="bg-warm-red text-white px-6 py-2.5 rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-warm-red/30"
                    >
                        Donate Now
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-slate-800 focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 overflow-hidden"
                    >
                        <div className="flex flex-col p-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={clsx(
                                        'text-lg font-medium',
                                        location.pathname === link.path ? 'text-warm-red' : 'text-slate-600'
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                to="/donate"
                                className="bg-warm-red text-white px-6 py-3 rounded-xl font-semibold text-center mt-2 shadow-md"
                            >
                                Donate Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
