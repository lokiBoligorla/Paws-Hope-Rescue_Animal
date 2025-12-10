import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Heart, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-white">
                            <Heart className="w-8 h-8 text-warm-red fill-warm-red" />
                            <span>Paws & <span className="text-warm-red">Hope</span></span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed">
                            Dedicated to rescuing, rehabilitating, and rehoming animals in need. Join us in making the world a better place, one paw at a time.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <SocialIcon icon={<Facebook className="w-5 h-5" />} href="#" />
                            <SocialIcon icon={<Twitter className="w-5 h-5" />} href="#" />
                            <SocialIcon icon={<Instagram className="w-5 h-5" />} href="#" />
                            <SocialIcon icon={<Linkedin className="w-5 h-5" />} href="#" />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <FooterLink to="/about" text="About Us" />
                            <FooterLink to="/adopt" text="Adopt a Pet" />
                            <FooterLink to="/donate" text="Make a Donation" />
                            <FooterLink to="/volunteer" text="Volunteer" />
                            <FooterLink to="/stories" text="Success Stories" />
                            <FooterLink to="/contact" text="Contact" />
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-warm-red flex-shrink-0 mt-1" />
                                <span>123 Animal Rescue Lane,<br />Kindness City, KC 54321</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-warm-red flex-shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-warm-red flex-shrink-0" />
                                <span>hello@pawshope.org</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Newsletter</h3>
                        <p className="text-slate-400 mb-4">Subscribe to get updates on new rescues and events.</p>
                        <form className="space-y-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-warm-red text-white placeholder-slate-500"
                            />
                            <button
                                type="submit"
                                className="w-full bg-warm-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors flex items-center justify-center space-x-2"
                            >
                                <span>Subscribe</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} Paws & Hope Rescue Foundation. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-warm-red transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-warm-red transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialIcon = ({ icon, href }) => (
    <a
        href={href}
        className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-warm-red hover:text-white transition-all duration-300"
    >
        {icon}
    </a>
);

const FooterLink = ({ to, text }) => (
    <li>
        <Link to={to} className="text-slate-400 hover:text-warm-red transition-colors flex items-center">
            <span className="w-1.5 h-1.5 bg-warm-red rounded-full mr-2 opacity-0 hover:opacity-100 transition-opacity"></span>
            {text}
        </Link>
    </li>
);

export default Footer;
