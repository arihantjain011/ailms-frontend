import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Star,
    Users,
    Clock,
    PlayCircle,
    CheckCircle,
    ChevronRight,
    ChevronDown,
    ShieldCheck,
    Globe,
    Share2,
    Heart,
    ShoppingCart,
    BookOpen,
    Award,
    FileText,
    Play
} from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/ui/Toast';
import { mockCourses } from '../data/mockData';

const CourseDetailPage = () => {
    const { id: courseId } = useParams();
    const navigate = useNavigate();
    const { token, apiCall, addToWishlist, removeFromWishlist, enrollInCourse } = useAuth();
    const { addToast } = useToast();

    const [course, setCourse] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [inWishlist, setInWishlist] = useState(false);
    const [enrolled, setEnrolled] = useState(false);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);
    const [expandedSections, setExpandedSections] = useState({});

    useEffect(() => {
        const fetchCourseDetails = async () => {
            let fetchedCourse = null;
            try {
                setIsLoading(true);
                const data = await apiCall(`/courses/${courseId}`);
                if (data.success && data.course) {
                    fetchedCourse = data.course;
                    setEnrolled(data.course.enrolled);
                } else {
                    const fallback = mockCourses.find(c => c.id === parseInt(courseId));
                    if (fallback) fetchedCourse = fallback;
                }

                if (fetchedCourse) {
                    setCourse(fetchedCourse);
                    if (fetchedCourse.curriculum) {
                        const initial = {};
                        fetchedCourse.curriculum.forEach((_, i) => { initial[i] = true; });
                        setExpandedSections(initial);
                    }
                } else {
                    addToast('Failed to load course details', 'error');
                }

                if (token && fetchedCourse) {
                    try {
                        const wishlistData = await apiCall('/wishlist');
                        setInWishlist(wishlistData.wishlist?.some(item => item.course_id === parseInt(courseId)) || false);
                    } catch (e) {
                        console.warn('Wishlist check failed:', e);
                    }
                }
            } catch (err) {
                console.error('Error fetching course details:', err);
                const fallback = mockCourses.find(c => c.id === parseInt(courseId));
                if (fallback) {
                    setCourse(fallback);
                    if (fallback.curriculum) {
                        const initial = {};
                        fallback.curriculum.forEach((_, i) => { initial[i] = true; });
                        setExpandedSections(initial);
                    }
                } else {
                    addToast('Failed to load course details', 'error');
                }
            } finally {
                setIsLoading(false);
            }
        };

        fetchCourseDetails();
    }, [courseId, apiCall, token, addToast]);

    const toggleSection = (index) => {
        setExpandedSections(prev => ({ ...prev, [index]: !prev[index] }));
    };

    const handleWishlistToggle = async () => {
        if (!token) {
            addToast('Please login to use wishlist', 'info');
            return;
        }

        try {
            if (inWishlist) {
                await removeFromWishlist(course.id);
                setInWishlist(false);
                addToast('Removed from wishlist', 'info');
            } else {
                await addToWishlist(course.id);
                setInWishlist(true);
                addToast('Added to wishlist', 'success');
            }
        } catch (error) {
            addToast('Action failed', 'error');
        }
    };

    const handleEnroll = async () => {
        if (!token) {
            addToast('Please login to enroll', 'info');
            navigate('/login');
            return;
        }

        try {
            await enrollInCourse(course.id);
            setEnrolled(true);
            addToast(`Successfully enrolled in ${course.title}!`, 'success');
            navigate(`/learning/${course.id}`);
        } catch (error) {
            addToast('Enrollment failed', 'error');
        }
    };

    if (isLoading) {
        return (
            <MainLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            </MainLayout>
        );
    }

    if (!course) {
        return (
            <MainLayout>
                <div className="min-h-screen flex flex-col items-center justify-center p-4">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Course not found</h2>
                    <Link to="/courses">
                        <Button>Back to Courses</Button>
                    </Link>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <section className="bg-slate-900 pt-32 pb-20 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-600/10 blur-[100px] -z-0"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <div className="flex gap-2 mb-6">
                            <Badge variant="primary" className="bg-primary-500/20 text-primary-200 border-none">{course.category}</Badge>
                            <Badge variant="secondary" className="bg-white/10 text-white border-none">{course.level}</Badge>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight !text-white">
                            {course.title}
                        </h1>
                        <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                            {course.description}
                        </p>
                        <div className="flex flex-wrap gap-6 items-center text-sm font-medium">
                            <div className="flex items-center gap-2 text-amber-400">
                                <Star size={18} fill="currentColor" />
                                <span className="text-lg font-bold text-white">{course.rating}</span>
                                <span className="text-slate-400">({course.reviews_count || 0} reviews)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users size={18} className="text-primary-400" />
                                <span>{course.students_count?.toLocaleString() || 0} students enrolled</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={18} className="text-primary-400" />
                                <span>{course.duration} total duration</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-12 pb-20">
                        <Card className="shadow-lg border-slate-100">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">What you'll learn</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {(course.what_you_learn || []).map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.05 }}
                                        className="flex gap-3"
                                    >
                                        <CheckCircle size={20} className="text-emerald-500 shrink-0" />
                                        <span className="text-slate-600 text-sm font-medium">{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </Card>

                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <h2 className="text-2xl font-bold text-slate-900">Course Content</h2>
                                <p className="text-sm font-bold text-slate-500">
                                    {course.curriculum?.length || 0} sections - {course.lessons_count} lessons - {course.duration}
                                </p>
                            </div>
                            
                            <div className="space-y-3">
                                {course.curriculum && course.curriculum.length > 0 ? (
                                    course.curriculum.map((section, sectionIndex) => (
                                        <motion.div
                                            key={sectionIndex}
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: sectionIndex * 0.05 }}
                                            className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                                        >
                                            <button
                                                onClick={() => toggleSection(sectionIndex)}
                                                className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <ChevronDown 
                                                        size={20} 
                                                        className={`text-slate-400 transition-transform ${expandedSections[sectionIndex] ? 'rotate-0' : '-rotate-90'}`}
                                                    />
                                                    <div className="text-left">
                                                        <h3 className="font-bold text-slate-900">{section.title}</h3>
                                                        <p className="text-xs text-slate-500">{section.lessons.length} lessons</p>
                                                    </div>
                                                </div>
                                            </button>
                                            
                                            <AnimatePresence>
                                                {expandedSections[sectionIndex] && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="border-t border-slate-100">
                                                            {section.lessons.map((lesson, lessonIndex) => (
                                                                <div
                                                                    key={lesson.id}
                                                                    className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-b-0"
                                                                >
                                                                    <div className="flex items-center gap-4">
                                                                        {lesson.completed ? (
                                                                            <CheckCircle size={18} className="text-emerald-500" />
                                                                        ) : (
                                                                            <PlayCircle size={18} className="text-slate-300" />
                                                                        )}
                                                                        <div>
                                                                            <p className={`font-medium text-sm ${lesson.completed ? 'text-slate-900' : 'text-slate-700'}`}>
                                                                                {lesson.title}
                                                                            </p>
                                                                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                                                                <Clock size={12} />
                                                                                <span>{lesson.duration}</span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    <Button 
                                                                        variant="ghost" 
                                                                        size="sm"
                                                                        className="text-primary-600"
                                                                        onClick={() => setIsVideoPlaying(true)}
                                                                    >
                                                                        <Play size={16} />
                                                                    </Button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    ))
                                ) : (
                                    <p className="text-slate-500 italic p-8 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                                        Curriculum details coming soon...
                                    </p>
                                )}
                            </div>
                        </div>

                        {course.requirements && course.requirements.length > 0 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold text-slate-900">Requirements</h2>
                                <ul className="space-y-3">
                                    {course.requirements.map((req, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <ChevronRight size={18} className="text-slate-400 mt-0.5 shrink-0" />
                                            <span className="text-slate-600">{req}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-slate-900">Your Instructor</h2>
                            <div className="flex items-start gap-6">
                                <img 
                                    src={course.instructor_avatar || `https://i.pravatar.cc/150?u=${course.instructor_name}`} 
                                    className="w-24 h-24 rounded-2xl object-cover shadow-lg" 
                                    alt={course.instructor_name}
                                />
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">{course.instructor_name}</h3>
                                    <p className="text-primary-600 font-bold text-sm mt-0.5 uppercase tracking-wider">
                                        Senior Software Engineer and Educator
                                    </p>
                                    <div className="flex items-center gap-4 mt-3 text-sm text-slate-500">
                                        <div className="flex items-center gap-1">
                                            <Users size={16} />
                                            <span>100k+ Students</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <PlayCircle size={16} />
                                            <span>12 Courses</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Star size={16} />
                                            <span>4.9 Rating</span>
                                        </div>
                                    </div>
                                    <p className="mt-4 text-slate-600 leading-relaxed text-[15px]">
                                        {course.instructor_bio || `${course.instructor_name} is a passionate developer and educator dedicated to sharing knowledge through practical experience.`}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-slate-900">Student Reviews</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { name: "Sarah M.", rating: 5, text: "Excellent course! The instructor explains everything clearly and the projects are practical.", date: "2 weeks ago" },
                                    { name: "John D.", rating: 5, text: "This course transformed my understanding. Highly recommended!", date: "1 month ago" },
                                ].map((review, i) => (
                                    <Card key={i} className="bg-slate-50 border-none">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                                                {review.name[0]}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900 text-sm">{review.name}</p>
                                                <div className="flex items-center gap-1">
                                                    {[...Array(5)].map((_, j) => (
                                                        <Star key={j} size={12} className={j < review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'} />
                                                    ))}
                                                </div>
                                            </div>
                                            <span className="ml-auto text-xs text-slate-400">{review.date}</span>
                                        </div>
                                        <p className="text-slate-600 text-sm">{review.text}</p>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="sticky top-24 space-y-6">
                            <Card className="shadow-2xl border-none p-0 overflow-hidden">
                                <div className="aspect-video relative group cursor-pointer" onClick={() => setIsVideoPlaying(true)}>
                                    <img src={course.thumbnail} className="w-full h-full object-cover" alt={course.title} />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all">
                                        <div className="bg-white/90 p-4 rounded-full shadow-xl group-hover:scale-110 transition-transform">
                                            <PlayCircle size={32} className="text-primary-600" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <div className="flex items-end gap-3 mb-6">
                                        <span className="text-4xl font-display font-bold text-slate-900">${course.price}</span>
                                        <span className="text-slate-400 line-through font-bold mb-1">${(course.price * 1.6).toFixed(2)}</span>
                                        <Badge variant="success" className="mb-2 ml-auto text-[10px] uppercase">60% OFF</Badge>
                                    </div>

                                    <div className="space-y-3">
                                        {enrolled ? (
                                            <Link to={`/learning/${course.id}`}>
                                                <Button className="w-full h-12 text-lg gap-2">
                                                    <BookOpen size={20} /> Continue Learning
                                                </Button>
                                            </Link>
                                        ) : (
                                            <Button onClick={handleEnroll} className="w-full h-12 text-lg gap-2">
                                                <ShoppingCart size={20} /> Enroll Now
                                            </Button>
                                        )}
                                        <Button
                                            variant="secondary"
                                            onClick={handleWishlistToggle}
                                            className={`w-full h-12 gap-2 ${inWishlist ? 'text-red-600 bg-red-50 border-red-200 hover:bg-red-100' : ''}`}
                                        >
                                            <Heart size={20} fill={inWishlist ? "currentColor" : "none"} />
                                            {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                        </Button>
                                        <Button variant="ghost" onClick={() => setShowShareModal(true)} className="w-full h-12">
                                            <Share2 size={18} className="mr-2" /> Share Course
                                        </Button>
                                    </div>
                                    <p className="text-[11px] text-center text-slate-400 font-bold uppercase mt-4">30-Day Money-Back Guarantee</p>

                                    <div className="mt-8 space-y-4">
                                        <p className="font-bold text-sm text-slate-900">This course includes:</p>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                                                <ShieldCheck size={18} className="text-primary-500" />
                                                Full lifetime access
                                            </div>
                                            <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                                                <Globe size={18} className="text-primary-500" />
                                                Certificate of completion
                                            </div>
                                            <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                                                <FileText size={18} className="text-primary-500" />
                                                {course.lessons_count} downloadable resources
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>

            <Modal isOpen={isVideoPlaying} onClose={() => setIsVideoPlaying(false)} title="Course Preview" size="lg">
                <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
                    <video
                        src={course.video_url}
                        className="w-full h-full object-contain"
                        controls
                        autoPlay
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>
            </Modal>

            <Modal isOpen={showShareModal} onClose={() => setShowShareModal(false)} title="Share this Course" size="md">
                <div className="space-y-4">
                    <p className="text-slate-600">Share this course with your friends and colleagues!</p>
                    <div className="flex gap-3">
                        <Button variant="secondary" className="flex-1">Copy Link</Button>
                        <Button variant="secondary" className="flex-1">Twitter</Button>
                        <Button variant="secondary" className="flex-1">LinkedIn</Button>
                    </div>
                </div>
            </Modal>
        </MainLayout>
    );
};

export default CourseDetailPage;

