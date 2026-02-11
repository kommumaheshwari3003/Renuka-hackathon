import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle hash scrolling
    useEffect(() => {
        if (location.hash) {
            const element = document.querySelector(location.hash);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Features', path: '/#features' },
        { name: 'How it Works', path: '/#how-it-works' },
        { name: 'Login', path: '/login' },
    ];

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/' && !location.hash;
        if (path.includes('#')) {
            return location.hash === path.substring(path.indexOf('#'));
        }
        return location.pathname === path;
    };

    const handleNavClick = (path) => {
        setIsMobileMenuOpen(false);
        // If clicking a hash link while on home page, manually scroll just in case
        if (path.includes('#') && location.pathname === '/') {
            const hash = path.substring(path.indexOf('#'));
            const element = document.querySelector(hash);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled || location.pathname !== '/' ? 'bg-black/90 backdrop-blur-md border-b border-white/10 shadow-lg' : 'bg-transparent pt-4'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                            <Rocket size={20} absoluteStrokeWidth />
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                            AI Learning Path
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => handleNavClick(link.path)}
                                className={`text-sm font-medium transition-colors relative group ${isActive(link.path) ? 'text-white' : 'text-gray-300 hover:text-white'}`}
                            >
                                {link.name}
                                <span className={`absolute -bottom-1 left-0 h-0.5 bg-cyan-500 transition-all ${isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                            </Link>
                        ))}
                        <Link to="/signup" className="px-6 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-gray-200 transition-transform transform hover:scale-105">
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-white p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-6 py-4 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`block text-lg font-medium ${isActive(link.path) ? 'text-white' : 'text-gray-300 hover:text-white'}`}
                                    onClick={() => handleNavClick(link.path)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/signup" className="block w-full py-3 bg-cyan-500 text-black font-bold rounded-lg mt-4 text-center" onClick={() => setIsMobileMenuOpen(false)}>
                                Get Started
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
