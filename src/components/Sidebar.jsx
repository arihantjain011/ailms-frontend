import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    Settings,
    LogOut,
    GraduationCap,
    MessageSquare,
    Award,
    ChevronRight,
    Heart,
    FileText,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { clsx } from 'clsx';

const Sidebar = () => {
    const navigate = useNavigate();
    const { logout, user } = useAuth();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
{ icon: BookOpen, label: 'My Courses', path: '/my-courses' },
        { icon: Heart, label: 'Wishlist', path: '/wishlist' },
        { icon: Award, label: 'Certificates', path: '/certificates' },
        { icon: MessageSquare, label: 'Discussions', path: '/discussions' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-100 z-50 flex flex-col pt-6 pb-8">
            <div className="px-6 mb-10">
                <NavLink to="/" className="flex items-center gap-2 group">
                    <div className="bg-primary-600 p-1.5 rounded-lg text-white">
                        <GraduationCap size={20} />
                    </div>
                    <span className="font-display font-bold text-xl tracking-tight text-slate-900">EduFlow</span>
                </NavLink>
            </div>

            <nav className="flex-1 px-4 space-y-1.5">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => clsx(
                            'flex items-center justify-between px-3 h-11 rounded-xl transition-all duration-200 group text-sm font-semibold',
                            isActive
                                ? 'bg-primary-50 text-primary-600 shadow-sm shadow-primary-50'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                <div className="flex items-center gap-3">
                                    <item.icon size={20} className={clsx(
                                        'transition-colors',
                                        isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'
                                    )} />
                                    {item.label}
                                </div>
                                {isActive && <ChevronRight size={14} className="text-primary-600" />}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>


            <div className="px-4 mt-auto space-y-2">
                {/* User Info */}
                <div className="flex items-center gap-3 px-3 py-3 bg-slate-50 rounded-xl mb-2">
                    <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs">
                        {user?.name?.split(' ').map(n => n[0]).join('') || 'AJ'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{user?.name || 'User'}</p>
                        <p className="text-xs text-slate-500 truncate">{user?.email || 'user@example.com'}</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 h-11 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all font-semibold text-sm group"
                >
                    <LogOut size={20} className="text-slate-400 group-hover:text-red-500 transition-colors" />
                    Log Out
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;

