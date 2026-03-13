import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    User,
    Mail,
    MapPin,
    Link as LinkIcon,
    Edit3,
    Award,
    BookOpen,
    Clock,
    Download,
    ExternalLink
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { useAuth } from '../contexts/AuthContext';

const ProfilePage = () => {
    const { user } = useAuth();

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    };

    return (
        <DashboardLayout>
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Profile Header */}
                <Card className="relative overflow-hidden border-none shadow-xl" noPadding>
                    <div className="h-40 bg-gradient-to-r from-primary-600 to-indigo-600"></div>
                    <div className="px-8 pb-8">
                        <div className="relative -mt-16 mb-6 flex justify-between items-end">
                            <div className="relative">
                                <div className="w-32 h-32 rounded-3xl bg-white p-1.5 shadow-xl">
                                    <div className="w-full h-full rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 text-4xl font-display font-bold border-4 border-white">
                                        {getInitials(user?.name)}
                                    </div>
                                </div>
                                <div className="absolute bottom-2 right-2 p-1.5 bg-primary-600 rounded-lg text-white border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform">
                                    <Edit3 size={16} />
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Button variant="secondary" size="sm" className="gap-2">
                                    <LinkIcon size={16} /> Share Profile
                                </Button>
                                <Button size="sm" className="gap-2">
                                    <Edit3 size={16} /> Edit Profile
                                </Button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="md:col-span-2">
                                <h1 className="text-3xl font-display font-bold text-slate-900">{user?.name}</h1>
                                <p className="text-slate-500 font-medium mt-1">{user?.role === 'instructor' ? 'Instructor' : 'Student'} Profile</p>
                                <div className="flex flex-wrap gap-4 mt-6">
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full">
                                        <MapPin size={16} className="text-primary-500" /> New Delhi, India
                                    </div>
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full">
                                        <Mail size={16} className="text-primary-500" /> {user?.email}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full">
                                        <LinkIcon size={16} className="text-primary-500" /> github.com/arihant
                                    </div>
                                </div>
                            </div>
                            <div className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Learning Progress</p>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-sm font-bold">
                                        <span className="text-slate-700">Level 12</span>
                                        <span className="text-primary-600">2,450 XP</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary-600 w-[70%] rounded-full"></div>
                                    </div>
                                    <p className="text-[11px] text-slate-500 font-medium">Keep learning to grow your expertise!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Stats & Certificates */}
                    <div className="space-y-8">
                        <h2 className="text-xl font-bold text-slate-900">My Badges</h2>
                        <Card className="grid grid-cols-3 gap-4">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="aspect-square bg-slate-50 rounded-xl flex items-center justify-center group cursor-pointer hover:bg-primary-50 transition-colors">
                                    <Award size={32} className={`transition-colors ${i <= 3 ? 'text-primary-500 opacity-100' : 'text-slate-300 opacity-50'}`} />
                                </div>
                            ))}
                        </Card>

                        <h2 className="text-xl font-bold text-slate-900 mt-10">Certificates</h2>
                        <div className="space-y-4">
                            {[
                                { title: 'Advanced React', date: 'Jan 2026' },
                                { title: 'UI Design Patterns', date: 'Dec 2025' }
                            ].map((cert, i) => (
                                <Card key={i} className="flex items-center justify-between p-4 group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                                            <Award size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">{cert.title}</p>
                                            <p className="text-[11px] font-medium text-slate-400">{cert.date}</p>
                                        </div>
                                    </div>
                                    <button className="p-2 text-slate-400 hover:text-primary-600 transition-colors">
                                        <Download size={18} />
                                    </button>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Experience & Achievements */}
                    <div className="lg:col-span-2 space-y-8">
                        <h2 className="text-xl font-bold text-slate-900">Completed Courses</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card className="text-center py-8 border-dashed">
                                <p className="text-slate-400 text-sm font-medium">No courses completed yet.</p>
                                <Link to="/courses">
                                    <Button variant="secondary" size="sm" className="mt-4">Explore Courses</Button>
                                </Link>
                            </Card>
                        </div>

                        <h2 className="text-xl font-bold text-slate-900 mt-10">Technical Mastery</h2>
                        <Card>
                            <div className="space-y-6">
                                {[
                                    { skill: 'React.js', level: 90 },
                                    { skill: 'Tailwind CSS', level: 95 },
                                    { skill: 'UI/UX Design', level: 75 },
                                    { skill: 'Node.js', level: 60 },
                                ].map((s) => (
                                    <div key={s.skill} className="space-y-2">
                                        <div className="flex justify-between text-sm font-bold">
                                            <span className="text-slate-700">{s.skill}</span>
                                            <span className="text-slate-400">{s.level}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${s.level}%` }}
                                                transition={{ duration: 1 }}
                                                className="h-full bg-primary-500 rounded-full"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default ProfilePage;
