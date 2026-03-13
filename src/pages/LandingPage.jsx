
import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star, Users, BookOpen, CheckCircle, Award, TrendingUp, Quote, Play } from 'lucide-react';
import Card from '../components/ui/Card';
import { useAuth } from '../contexts/AuthContext';
import { testimonials } from '../data/mockData';
import MainLayout from '../layouts/MainLayout';
import { Link } from 'react-router-dom';

const fallbackCourses = [
  {
    id: 1,
    title: "Mastering React & Framer Motion",
    description: "Learn how to build stunning, high-performance web applications with advanced animations.",
    price: 89.99,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    category: "Development",
    rating: 4.8,
    reviews_count: 1240,
    students_count: 12000
  },
  {
    id: 2,
    title: "UI/UX Design for SaaS Products",
    description: "Deep dive into product design principles that matter for modern software companies.",
    price: 74.99,
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
    category: "Design",
    rating: 4.9,
    reviews_count: 890,
    students_count: 8000
  },
  {
    id: 3,
    title: "Advanced Tailwind CSS Techniques",
    description: "Go beyond the basics and learn how to build complex layouts and custom design systems.",
    price: 49.99,
    thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800",
    category: "Development",
    rating: 4.7,
    reviews_count: 650,
    students_count: 5000
  }
];

const demoVideo = {
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  mentors: [
    { name: "Raj Patel", role: "Google", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Priya Sharma", role: "Flipkart", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Dr. Amit Kumar", role: "Microsoft", avatar: "https://i.pravatar.cc/150?img=12" }
  ]
};

const LandingPage = () => {
    const { apiCall } = useAuth();
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showVideo, setShowVideo] = useState(false);
    const heroRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    useEffect(() => {
        const fetchFeaturedCourses = async () => {
            try {
                setIsLoading(true);
                const data = await apiCall('/courses');
                if (data.success && data.courses.length > 0) {
                    setCourses(data.courses.slice(0, 3));
                } else {
                    setCourses(fallbackCourses);
                }
            } catch (err) {
                console.error('Error fetching featured courses:', err);
                setCourses(fallbackCourses);
            } finally {
                setIsLoading(false);
            }
        };

        fetchFeaturedCourses();
    }, [apiCall]);

    return (
        <MainLayout>
            {showVideo && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80" onClick={() => setShowVideo(false)}>
                    <div className="bg-white rounded-2xl overflow-hidden max-w-3xl w-full" onClick={e => e.stopPropagation()}>
                        <div className="relative aspect-video">
                            <iframe src={demoVideo.videoUrl} className="w-full h-full" allowFullScreen></iframe>
                        </div>
                        <div className="p-4 flex justify-between items-center">
                            <div className="flex gap-3">
                                {demoVideo.mentors.map((m, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <img src={m.avatar} className="w-8 h-8 rounded-full" alt={m.name} />
                                        <span className="text-sm font-medium">{m.name}</span>
                                    </div>
                                ))}
                            </div>
                            <button onClick={() => setShowVideo(false)} className="px-4 py-2 bg-slate-200 rounded-lg">Close</button>
                        </div>
                    </div>
                </div>
            )}

            <section ref={heroRef} className="relative overflow-hidden pt-20 pb-20 lg:pt-32 lg:pb-32">
                <motion.div style={{ y, opacity }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
                        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-100 rounded-full blur-[120px]" />
                        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-indigo-50 rounded-full blur-[100px]" />
                    </div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-4xl mx-auto">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-primary-600 uppercase bg-primary-50 rounded-full">
                                    Next-Gen Learning Experience
                                </span>
                                <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 tracking-tight leading-tight mb-8">
                                    Master the skills that <span className="bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">shape the future.</span>
                                </h1>
                                <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                                    Join 50,000+ students learning the world's most in-demand skills from industry experts.
                                    Project-based courses designed for the modern era.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <Link to="/courses">
                                        <button className="w-full sm:w-auto gap-2 bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all flex items-center justify-center">
                                            Explore Courses <ArrowRight size={20} />
                                        </button>
                                    </Link>
                                    <button onClick={() => setShowVideo(true)} className="w-full sm:w-auto gap-2 bg-white text-slate-700 px-8 py-3 rounded-xl font-bold border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center">
                                        <Play size={20} /> Watch Demo
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </section>

            <section className="py-12 bg-white border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: 'Active Students', value: '50k+', icon: Users },
                            { label: 'Total Courses', value: '450+', icon: BookOpen },
                            { label: 'Expert Mentors', value: '120+', icon: Star },
                            { label: 'Success Rate', value: '98%', icon: CheckCircle },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center group"
                            >
                                <div className="flex justify-center mb-3">
                                    <stat.icon className="text-primary-600 group-hover:scale-110 transition-transform" size={24} />
                                </div>
                                <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex justify-between items-end mb-12"
                    >
                        <div>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Trending Courses</h2>
                            <p className="text-slate-600 max-w-md">Hand-picked premium courses to jumpstart your career in tech and design.</p>
                        </div>
                        <Link to="/courses" className="hidden md:flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
                            View All Courses <ArrowRight size={20} />
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {isLoading ? (
                            [1, 2, 3].map(i => (
                                <div key={i} className="h-96 bg-slate-200/50 animate-pulse rounded-3xl" />
                            ))
                        ) : (
                            courses.map((course, i) => (
                                <motion.div
                                    key={course.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Card className="h-full flex flex-col group cursor-pointer border-slate-200/60 hover:border-primary-200" noPadding>
                                        <Link to={`/course/${course.id}`}>
                                            <div className="relative aspect-video overflow-hidden">
                                                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                                <div className="absolute top-4 left-4">
                                                    <span className="px-3 py-1 bg-white/90 backdrop-blur shadow-sm rounded-full text-xs font-bold text-slate-900 uppercase">
                                                        {course.category}
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                        <div className="p-6 flex flex-col flex-1">
                                            <div className="flex items-center gap-1 text-amber-500 mb-3">
                                                <Star size={16} fill="currentColor" />
                                                <span className="text-sm font-bold text-slate-900">{course.rating}</span>
                                                <span className="text-xs text-slate-400 font-medium">({course.reviews_count || 0})</span>
                                            </div>
                                            <Link to={`/course/${course.id}`}>
                                                <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight group-hover:text-primary-700 transition-colors">
                                                    {course.title}
                                                </h3>
                                            </Link>
                                            <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                                                {course.description}
                                            </p>
                                            <div className="mt-auto pt-6 border-t border-slate-100 flex justify-between items-center text-sm font-medium text-slate-500">
                                                <div className="flex items-center gap-1.5">
                                                    <Users size={16} /> {course.students_count || 0}+
                                                </div>
                                                <div className="text-lg font-bold text-slate-900">${course.price}</div>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                            Loved by learners worldwide
                        </h2>
                        <p className="text-slate-600 max-w-xl mx-auto">
                            See what our students have to say about their learning experience.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {testimonials.map((testimonial, i) => (
                            <motion.div
                                key={testimonial.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full">
                                    <Quote className="text-primary-100 mb-4" size={32} />
                                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                                        "{testimonial.content}"
                                    </p>
                                    <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                                        <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">{testimonial.name}</p>
                                            <p className="text-xs text-slate-500">{testimonial.role}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                            Why choose EduFlow?
                        </h2>
                        <p className="text-slate-600 max-w-xl mx-auto">
                            We provide everything you need to accelerate your learning journey.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: Award, title: "Industry-Recognized Certificates", description: "Earn certificates that employers recognize and value." },
                            { icon: TrendingUp, title: "Track Your Progress", description: "Monitor your learning journey with detailed analytics." },
                            { icon: Users, title: "Expert Instructors", description: "Learn from industry professionals with real-world experience." }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full text-center group hover:border-primary-200 transition-all">
                                    <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-600 transition-colors">
                                        <feature.icon className="text-primary-600 group-hover:text-white transition-colors" size={32} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                    <p className="text-slate-600">{feature.description}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-primary-900 relative overflow-hidden">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">
                            Ready to start your learning journey?
                        </h2>
                        <p className="text-primary-100 text-lg mb-10 opacity-90 max-w-xl mx-auto">
                            Join thousands of satisfied students and transform your career today with world-class education.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/signup">
                                <button className="px-8 py-3 bg-white text-primary-900 rounded-xl font-bold hover:bg-primary-50 transition-all">
                                    Get Started Now
                                </button>
                            </Link>
                            <button className="px-8 py-3 bg-transparent border-white text-white border-2 rounded-xl font-bold hover:bg-white/10 transition-all">
                                Contact Sales
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </MainLayout>
    );
};

export default LandingPage;

