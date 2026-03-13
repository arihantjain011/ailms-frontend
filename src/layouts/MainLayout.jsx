import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-50 transition-colors">
            <Navbar />
            <main className="pt-16">
                {children}
            </main>
            <footer className="bg-white border-t border-slate-200 py-12 mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="col-span-2 md:col-span-1">
                            <span className="font-display font-bold text-xl text-primary-600">EduFlow</span>
                            <p className="mt-4 text-slate-500 text-sm max-w-xs">
                                Empowering the next generation of creators through high-quality, project-based learning.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-4">Platform</h4>
                            <ul className="space-y-2 text-sm text-slate-600">
                                <li><Link to="/courses" className="hover:text-primary-600 transition-colors">Courses</Link></li>
                                <li><Link to="/mentors" className="hover:text-primary-600 transition-colors">Mentors</Link></li>
                                <li><Link to="/pricing" className="hover:text-primary-600 transition-colors">Pricing</Link></li>
                                <li><Link to="/enterprise" className="hover:text-primary-600 transition-colors">Enterprise</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-4">Resources</h4>
                            <ul className="space-y-2 text-sm text-slate-600">
                                <li><Link to="/blog" className="hover:text-primary-600 transition-colors">Blog</Link></li>
                                <li><Link to="/help" className="hover:text-primary-600 transition-colors">Help Center</Link></li>
                                <li><Link to="/guides" className="hover:text-primary-600 transition-colors">Guides</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
                            <ul className="space-y-2 text-sm text-slate-600">
                                <li><Link to="/about" className="hover:text-primary-600 transition-colors">About Us</Link></li>
                                <li><Link to="/careers" className="hover:text-primary-600 transition-colors">Careers</Link></li>
                                <li><Link to="/contact" className="hover:text-primary-600 transition-colors">Contact</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-slate-100 mt-12 pt-8 flex justify-between items-center">
                        <p className="text-slate-400 text-sm">© 2026 EduFlow Inc. All rights reserved.</p>
                        <div className="flex gap-6">
                            {/* Social Icons would go here */}
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;

