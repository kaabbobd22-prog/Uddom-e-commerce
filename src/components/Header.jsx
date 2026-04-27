import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

    // Grouped Links for easy navigation
    const navigationLinks = {
        shopping: [
            { name: 'All Categories', path: '/categories' },
            { name: 'Flash Sale ⚡', path: '/flash-sale' },
            { name: 'Grocery Store 🥦', path: '/grocery' },
            { name: 'Wholesale Hub 📦', path: '/wholesale' },
            { name: 'Offers & Coupons', path: '/offers' },
            { name: 'Browse Aisles', path: '/browse' },
        ],
        account: [
            { name: 'My Profile', path: '/account/profile' },
            { name: 'My Orders', path: '/account/orders' },
            { name: 'My Wishlist', path: '/account/wishlist' },
            { name: 'My Wallet', path: '/account/wallet' },
            { name: 'My Coupons', path: '/account/coupons' },
            { name: 'My Reviews', path: '/account/reviews' },
            { name: 'Notifications', path: '/account/notifications' },
            { name: 'Bulk Inquiry (RFQ)', path: '/bulk-inquiry' },
        ],
        support: [
            { name: 'Help Centre', path: '/help' },
            { name: 'About UDDOM', path: '/about' },
            { name: 'Contact Us', path: '/contact' },
            { name: 'Policies', path: '/policies' },
        ]
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">

            {/* 1. Top Mini Bar (Desktop Only) */}
            <div className="hidden md:block bg-gray-900 text-white py-1.5">
                <div className="container mx-auto px-4 flex justify-between items-center text-[11px] font-bold uppercase tracking-widest">
                    <div className="flex gap-4">
                        <span>📞 Support: +880 1234-567890</span>
                        <Link to="/help" className="hover:text-[#ff5722]">Help Centre</Link>
                    </div>
                    <div className="flex gap-4">
                        <Link to="/seller/register" className="text-[#ff5722]">Become a Seller</Link>
                        <Link to="/about" className="hover:text-[#ff5722]">Our Story</Link>
                    </div>
                </div>
            </div>

            {/* 2. Main Header */}
            <div className="container mx-auto px-4 py-3 md:py-4">
                <div className="flex items-center justify-between gap-4">

                    {/* Mobile Menu Toggle & Logo */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsMenuOpen(true)}
                            className="md:hidden text-gray-800 text-2xl"
                        >
                            ☰
                        </button>
                        <Link to="/" className="text-2xl md:text-3xl font-black text-gray-900 tracking-tighter flex items-center gap-1">
                            UDDOM<span className="text-[#ff5722]">.</span>
                        </Link>
                    </div>

                    {/* Search Bar (Desktop) */}
                    <div className="hidden md:flex flex-1 max-w-2xl relative">
                        <input
                            type="text"
                            placeholder="Search for products, brands or wholesale lots..."
                            className="w-full border-2 border-gray-100 bg-gray-50 rounded-full px-6 py-2.5 text-sm focus:outline-none focus:border-[#ff5722] transition"
                        />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#ff5722] text-white px-5 py-1.5 rounded-full text-xs font-bold hover:bg-black transition">
                            Search
                        </button>
                    </div>

                    {/* Action Icons & Login */}
                    <div className="flex items-center gap-2 md:gap-6">

                        {/* Desktop Account Dropdown */}
                        <div className="hidden md:relative md:block">
                            <button
                                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                                className="flex items-center gap-2 text-gray-700 hover:text-[#ff5722] font-bold text-sm transition"
                            >
                                <span className="text-xl">👤</span>
                                <span>Account</span>
                            </button>

                            {isUserDropdownOpen && (
                                <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                                    <div className="p-4 bg-gray-50 border-b">
                                        <p className="text-xs text-gray-500">Welcome to Uddom</p>
                                        <div className="flex gap-2 mt-2">
                                            <Link to="/login" className="flex-1 bg-[#ff5722] text-white text-center py-1.5 rounded text-xs font-bold">Login</Link>
                                            <Link to="/register" className="flex-1 border border-gray-200 text-center py-1.5 rounded text-xs font-bold">Register</Link>
                                        </div>
                                    </div>
                                    <div className="py-2">
                                        {navigationLinks.account.slice(0, 4).map((link, idx) => (
                                            <Link key={idx} to={link.path} className="block px-4 py-2 text-xs text-gray-600 hover:bg-orange-50 hover:text-[#ff5722]">{link.name}</Link>
                                        ))}
                                        <hr className="my-1 border-gray-50" />
                                        <Link to="/account/profile" className="block px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50">View Full Dashboard</Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Icons */}
                        <Link to="/account/wishlist" className="relative group">
                            <span className="text-xl md:text-2xl">🤍</span>
                            <span className="hidden md:block absolute -top-1 -right-1 bg-[#ff5722] text-white text-[8px] px-1 rounded-full">0</span>
                        </Link>

                        <Link to="/cart" className="relative group flex items-center gap-1 bg-gray-100 md:bg-transparent p-2 md:p-0 rounded-full">
                            <span className="text-xl md:text-2xl">🛒</span>
                            <div className="hidden md:block">
                                <p className="text-[10px] text-gray-400 font-bold leading-none">Cart</p>
                                <p className="text-xs font-bold text-gray-800 leading-none mt-1">৳0.00</p>
                            </div>
                            <span className="md:hidden absolute -top-1 -right-1 bg-black text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold">3</span>
                        </Link>

                        {/* Mobile Account Access (Fix) */}
                        <Link to="/login" className="md:hidden flex items-center justify-center bg-[#ff5722] text-white w-9 h-9 rounded-full shadow-sm font-bold">
                            👤
                        </Link>
                    </div>
                </div>

                {/* Search Bar (Mobile Only) */}
                <div className="mt-3 md:hidden">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full border border-gray-200 bg-gray-50 rounded-lg px-4 py-2 text-xs focus:outline-none"
                    />
                </div>
            </div>

            {/* 3. Bottom Nav / Category Links (Desktop) */}
            <nav className="hidden md:block border-t border-gray-100">
                <div className="container mx-auto px-4 flex gap-8 py-3 overflow-x-auto scrollbar-hide">
                    <Link to="/categories" className="flex items-center gap-2 text-sm font-black text-gray-800 hover:text-[#ff5722] whitespace-nowrap">
                        <span>☰</span> All Categories
                    </Link>
                    {navigationLinks.shopping.slice(1).map((link, idx) => (
                        <Link key={idx} to={link.path} className="text-sm font-bold text-gray-600 hover:text-[#ff5722] whitespace-nowrap transition">
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/bulk-inquiry" className="ml-auto text-sm font-bold text-blue-600 animate-pulse">
                        📢 Bulk Inquiry (RFQ)
                    </Link>
                </div>
            </nav>

            {/* 4. Mobile Menu Drawer (The Mega Drawer) */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-[100] flex">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsMenuOpen(false)}
                    ></div>

                    {/* Drawer Content */}
                    <div className="relative w-[85%] max-w-sm bg-white h-full shadow-2xl flex flex-col overflow-y-auto animate-slide-in">

                        {/* Drawer Header */}
                        <div className="p-5 bg-gray-900 text-white flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#ff5722] rounded-full flex items-center justify-center font-bold text-xl">U</div>
                                <div>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest leading-none">Welcome to</p>
                                    <p className="text-xl font-black mt-1">UDDOM</p>
                                </div>
                            </div>
                            <button onClick={() => setIsMenuOpen(false)} className="text-2xl text-gray-400">✕</button>
                        </div>

                        {/* Mobile Login/Register Fix */}
                        <div className="p-4 grid grid-cols-2 gap-3 bg-gray-50 border-b border-gray-100">
                            <Link
                                to="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className="bg-[#ff5722] text-white text-center py-2.5 rounded-lg font-bold text-xs shadow-sm"
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                onClick={() => setIsMenuOpen(false)}
                                className="bg-white border border-gray-200 text-gray-800 text-center py-2.5 rounded-lg font-bold text-xs shadow-sm"
                            >
                                Register
                            </Link>
                        </div>

                        {/* Navigation Sections */}
                        <div className="flex-1 p-6 space-y-8">

                            {/* Shop Sections */}
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Shop UDDOM</p>
                                <div className="grid grid-cols-1 gap-4">
                                    {navigationLinks.shopping.map((link, idx) => (
                                        <Link key={idx} to={link.path} onClick={() => setIsMenuOpen(false)} className="flex items-center justify-between text-sm font-bold text-gray-700 hover:text-[#ff5722]">
                                            {link.name} <span className="text-gray-300">→</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Customer Account Sections */}
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">My Account</p>
                                <div className="grid grid-cols-1 gap-4">
                                    {navigationLinks.account.map((link, idx) => (
                                        <Link key={idx} to={link.path} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-sm font-bold text-gray-700 hover:text-[#ff5722]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-gray-200 group-hover:bg-[#ff5722]"></span> {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Information Sections */}
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Information</p>
                                <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                                    {navigationLinks.support.map((link, idx) => (
                                        <Link key={idx} to={link.path} onClick={() => setIsMenuOpen(false)} className="text-xs font-bold text-gray-500 hover:text-[#ff5722]">
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* Drawer Footer */}
                        <div className="p-6 bg-orange-50 border-t border-orange-100">
                            <p className="text-xs font-bold text-orange-800">Become an UDDOM Seller</p>
                            <p className="text-[10px] text-orange-600 mt-1 mb-4">Open your store and reach millions of buyers nationwide.</p>
                            <Link to="/seller/register" onClick={() => setIsMenuOpen(false)} className="block w-full text-center bg-gray-900 text-white py-2.5 rounded-lg font-bold text-xs">Open My Store</Link>
                        </div>

                    </div>
                </div>
            )}

        </header>
    );
}