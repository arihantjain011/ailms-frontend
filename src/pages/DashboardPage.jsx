import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    BookOpen,
    Clock,
    Award,
    TrendingUp,
    ChevronRight,
    PlayCircle,
    Search,
    Bell,
    Target,
    Flame,
    FileText,
    Download,
    Code,
    Palette,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { useAuth } from '../contexts/AuthContext';

// Fallback enrolled courses when API fails
const fallbackEnrolledCourses = [
    {
        id: 1,
        title: "Mastering React & Framer Motion",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
        level: "Intermediate",
        category: "Development",
        instructor: "Aditya Sharma",
        progress_percentage: 65,
        lessons_count: 42
    },
    {
        id: 2,
        title: "UI/UX Design for SaaS Products",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
        level: "All Levels",
        category: "Design",
        instructor: "Sneha Patel",
        progress_percentage: 30,
        lessons_count: 28
    }
];

const DashboardPage = () => {
    const { user, apiCall } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setIsLoading(true);
                const data = await apiCall('/enrollments');
                if (data.success && data.enrollments && data.enrollments.length > 0) {
                    setEnrolledCourses(data.enrollments);
                } else {
                    setEnrolledCourses(fallbackEnrolledCourses);
                }
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                setEnrolledCourses(fallbackEnrolledCourses);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboardData();
    }, [apiCall]);

    const stats = [
        { label: 'Active Courses', value: enrolledCourses.length, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Completed', value: user?.completed_count || 0, icon: Award, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Learning Hours', value: user?.learning_hours || 0, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Certificates', value: user?.certificates_count || 0, icon: TrendingUp, color: 'text-primary-600', bg: 'bg-primary-50' },
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/courses?search=${encodeURIComponent(searchQuery)}`;
        }
    };

    const handleDownloadMaterial = (material) => {
        const content = `${material.title}\n\nCategory: ${material.category}\nSize: ${material.size}\n\nThis is a demo study material file.`;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${material.title.toLowerCase().replace(/\s+/g, '-')}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl font-display font-bold text-slate-900">Welcome back, {user?.name?.split(' ')[0] || 'Arihant'}! 👋</h1>
                    <p className="text-slate-500 mt-1 font-medium">You've completed {Math.round((user?.completedCourses?.length || 0) / (user?.enrolledCourses?.length || 3) * 100) || 80}% of your weekly goal. Keep it up!</p>
                </motion.div>

                {/* Quick Stats Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gradient-to-r from-primary-600 to-indigo-600 rounded-2xl p-6 text-white"
                >
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/20 rounded-xl">
                                <Flame className="text-amber-400" size={28} />
                            </div>
                            <div>
                                <p className="font-bold text-lg">{user?.streak || 5} Day Streak!</p>
                                <p className="text-primary-100 text-sm">Keep learning daily to maintain your streak</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl">
                            <Target size={20} />
                            <span className="font-bold">Daily Goal: 30 min</span>
                        </div>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + (i * 0.1) }}
                        >
                            <Card className="flex items-center gap-4 hover:shadow-md transition-shadow">
                                <div className={`${stat.bg} p-3 rounded-2xl`}>
                                    <stat.icon className={stat.color} size={24} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Study Materials Section */}
                <div>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-900">Study Materials</h2>
                        <Link to="/study-materials" className="text-primary-600 font-bold text-sm hover:underline">View All</Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { title: "React Complete Guide", category: "Frontend", icon: Code, size: "2.4 MB" },
                            { title: "JavaScript Essentials", category: "Programming", icon: Code, size: "1.8 MB" },
                            { title: "Node.js Backend Dev", category: "Backend", icon: FileText, size: "3.1 MB" },
                            { title: "UI/UX Design Principles", category: "Design", icon: Palette, size: "4.2 MB" },
                        ].map((material, i) => (
                            <motion.div
                                key={material.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + (i * 0.1) }}
                            >
                                <Card className="hover:shadow-md transition-all cursor-pointer group">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary-50 p-3 rounded-xl">
                                            <material.icon className="text-primary-600" size={20} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold text-slate-900 text-sm line-clamp-1 group-hover:text-primary-600 transition-colors">{material.title}</h3>
                                            <p className="text-xs text-slate-500 mt-1">{material.category} • {material.size}</p>
                                        </div>
                                        <button 
                                            onClick={() => handleDownloadMaterial(material)}
                                            className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all"
                                        >
                                            <Download size={16} />
                                        </button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content: Enrolled Courses */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-900">Enrolled Courses</h2>
                            <Link to="/my-courses" className="text-primary-600 font-bold text-sm hover:underline">View All</Link>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            {enrolledCourses.length > 0 ? enrolledCourses.map((course, i) => (
                                <motion.div
                                    key={course.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + (i * 0.1) }}
                                >
                                    <Card className="group cursor-pointer hover:border-slate-300 transition-all" noPadding>
                                        <div className="flex flex-col sm:flex-row p-4 gap-6">
                                            <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden shrink-0">
                                                <img src={course.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between py-1">
                                                <div>
                                                    <div className="flex justify-between items-start mb-2">
                                                        <Badge variant={course.level === 'Advanced' ? 'danger' : 'primary'}>{course.level}</Badge>
                                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{course.category}</span>
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors line-clamp-1">{course.title}</h3>
                                                    <p className="text-sm text-slate-500 font-medium mt-1">{course.instructor}</p>
                                                </div>

                                                <div className="mt-4">
                                                    <div className="flex justify-between items-center mb-2">
                                                        <span className="text-xs font-bold text-slate-600">{course.progress_percentage || 0}% Complete</span>
                                                        <span className="text-xs font-medium text-slate-400">{course.lessons_count} lessons total</span>
                                                    </div>
                                                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${course.progress_percentage || 0}%` }}
                                                            transition={{ duration: 1, delay: 0.8 }}
                                                            className="h-full bg-primary-600 rounded-full"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="hidden sm:flex flex-col justify-center pl-4 bg-slate-50/50 -my-4 -mr-4 px-6 rounded-r-2xl border-l border-slate-100">
                                                <Link to={`/learning/${course.id}`}>
                                                    <div className="bg-white p-2 rounded-full shadow-sm text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all cursor-pointer">
                                                        <PlayCircle size={28} />
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            )) : isLoading ? (
                                <div className="space-y-4">
                                    {[1, 2].map(i => (
                                        <div key={i} className="h-40 bg-slate-100 animate-pulse rounded-2xl"></div>
                                    ))}
                                </div>
                            ) : (
                                <Card className="text-center py-12">
                                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <BookOpen size={32} className="text-slate-400" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">No courses yet</h3>
                                    <p className="text-slate-500 mb-4">Start your learning journey by enrolling in a course.</p>
                                    <Link to="/courses">
                                        <Button>Browse Courses</Button>
                                    </Link>
                                </Card>
                            )}
                        </div>
                    </div>

                    {/* Sidebar Section: Activity & Stats */}
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
                        <Card className="space-y-6">
                            {[
                                { id: 1, type: "course_progress", title: "Mastering React", detail: "Completed 'Modern State Management'", time: "2 hours ago", icon: PlayCircle },
                                { id: 2, type: "achievement", title: "Weekly Goal", detail: "You've studied for 5 days in a row!", time: "5 hours ago", icon: Award },
                                { id: 3, type: "course_enroll", title: "Next.js Fullstack", detail: "Started new course", time: "1 day ago", icon: BookOpen },
                            ].map((activity, i) => (
                                <div key={activity.id} className="flex gap-4 relative group">
                                    {i !== 2 && (
                                        <div className="absolute left-[11px] top-7 bottom-0 w-[2px] bg-slate-100"></div>
                                    )}
                                    <div className="w-6 h-6 rounded-full bg-white border-2 border-primary-500 ring-4 ring-primary-50 shrink-0 z-10 flex items-center justify-center">
                                        <activity.icon size={12} className="text-primary-600" />
                                    </div>
                                    <div className="pb-1">
                                        <p className="text-sm font-bold text-slate-900 leading-tight">{activity.title}</p>
                                        <p className="text-xs text-slate-500 font-medium mt-0.5">{activity.detail}</p>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-2">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
                            <Link to="/profile">
                                <Button variant="ghost" className="w-full text-sm font-bold text-primary-600">View All Activity</Button>
                            </Link>
                        </Card>

                        <h2 className="text-xl font-bold text-slate-900 mt-10">Weekly Progress</h2>
                        <Card>
                            <div className="flex items-end justify-between h-32 gap-2 px-1">
                                {[
                                    { day: "Mon", hours: 2.5, title: "2.5 hours" },
                                    { day: "Tue", hours: 4, title: "4 hours" },
                                    { day: "Wed", hours: 1.5, title: "1.5 hours" },
                                    { day: "Thu", hours: 3, title: "3 hours" },
                                    { day: "Fri", hours: 5, title: "5 hours (Best day!)" },
                                    { day: "Sat", hours: 2, title: "2 hours" },
                                    { day: "Sun", hours: 0, title: "Rest day" },
                                ].map((day, index) => (
                                    <div key={day.day} className="flex-1 flex flex-col items-center gap-2 group relative">
                                        <div className="relative w-full h-full flex items-end" title={day.title}>
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: `${(day.hours / 5) * 100}%` }}
                                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                                className="w-full bg-gradient-to-t from-primary-400 to-primary-600 rounded-t-lg group-hover:from-primary-500 group-hover:to-primary-700 shadow-lg transition-all hover:scale-[1.05]"
                                            />
                                        </div>
                                        <motion.span 
                                            className="text-[10px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors"
                                            initial={{ y: 2 }}
                                            whileHover={{ y: 0 }}
                                        >
                                            {day.day}
                                        </motion.span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-1">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">This week</span>
                                    <span className="font-bold text-slate-900">18.0 hours</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-emerald-600 font-semibold">
                                    <TrendingUp className="w-3 h-3" />
                                    <span>+12% from last week</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default DashboardPage;

