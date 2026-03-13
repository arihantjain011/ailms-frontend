import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Maximize, Settings, ChevronLeft, MessageSquare, FileText, CheckCircle2, Lock, List, Save } from 'lucide-react';
import { Link, useParams, Navigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useAuth } from '../contexts/AuthContext';

const LearningPage = () => {
    const { id: courseId } = useParams();
    const { token, apiCall, isAuthenticated } = useAuth();

    const [course, setCourse] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('lessons');
    const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showSidebar, setShowSidebar] = useState(true);
    const [notes, setNotes] = useState('');
    const [savedNotes, setSavedNotes] = useState({});

    useEffect(() => {
        const fetchCourseContent = async () => {
            try {
                setIsLoading(true);
                const data = await apiCall(`/courses/${courseId}`);
                if (data.success) {
                    setCourse(data.course);

                    // Check enrollment
                    if (!data.course.enrolled) {
                        window.location.href = `/course/${courseId}`;
                    }
                }
            } catch (err) {
                console.error('Error fetching course content:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCourseContent();
    }, [courseId, apiCall]);

    if (isLoading) {
        return (
            <div className="h-screen flex items-center justify-center bg-slate-900">
                <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!course) return null;

    const currentLesson = course.lessons?.[currentLessonIndex];
    const completedLessonsCount = course.lessons?.filter(l => l.is_completed).length || 0;
    const totalLessonsCount = course.lessons?.length || 1;
    const progressPercentage = Math.round((completedLessonsCount / totalLessonsCount) * 100);

    const tabs = [
        { id: 'lessons', label: 'Lessons', icon: List },
        { id: 'notes', label: 'Notes', icon: FileText },
        { id: 'discussion', label: 'Discussion', icon: MessageSquare },
    ];

    const handleLessonComplete = async (lessonIndex) => {
        setCurrentLessonIndex(lessonIndex);
        const lesson = course.lessons[lessonIndex];

        if (!lesson.is_completed) {
            try {
                await apiCall(`/progress/${course.id}/${lesson.id}`, 'POST', {
                    is_completed: 1
                });
                // Update local state
                const updatedLessons = [...course.lessons];
                updatedLessons[lessonIndex].is_completed = true;
                setCourse({ ...course, lessons: updatedLessons });
            } catch (error) {
                console.error('Error updating progress:', error);
            }
        }
    };

    const saveNote = () => {
        if (notes.trim()) {
            setSavedNotes({
                ...savedNotes,
                [course.lessons[currentLessonIndex]?.id]: notes
            });
            setNotes('');
        }
    };

    return (
        <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">
            <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-50">
                <div className="flex items-center gap-4">
                    <Link to="/dashboard" className="text-slate-500 hover:text-slate-900">
                        <ChevronLeft size={24} />
                    </Link>
                    <div className="h-6 w-px bg-slate-200"></div>
                    <div>
                        <h1 className="text-slate-900 font-bold text-sm hidden md:block">{course.title}</h1>
                        <p className="text-xs font-medium text-primary-600 uppercase tracking-widest">{currentLesson?.title}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-3">
                        <span className="text-xs font-medium text-slate-500 uppercase">Progress: {progressPercentage}%</span>
                        <div className="w-32 h-1.5 bg-slate-100 rounded-full">
                            <div className="h-full bg-primary-500 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                        </div>
                    </div>
                    <Button size="sm" className="hidden sm:flex">Claim Certificate</Button>
                    <button onClick={() => setShowSidebar(!showSidebar)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
                        <List size={20} />
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                <div className="flex-1 bg-slate-900 flex flex-col relative group">
                    <div className="flex-1 flex items-center justify-center relative bg-gradient-to-br from-slate-800 to-slate-900">
                        <img src={course.thumbnail} className="w-full h-full object-cover opacity-30" alt="Course" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => setIsPlaying(!isPlaying)} className="cursor-pointer">
                                <div className="bg-primary-600/90 p-8 rounded-full">
                                    {isPlaying ? (
                                        <Pause size={48} className="text-white fill-white" />
                                    ) : (
                                        <Play size={48} className="text-white fill-white ml-1" />
                                    )}
                                </div>
                            </motion.button>
                        </div>
                        {!isPlaying && (
                            <div className="absolute bottom-8 text-center">
                                <p className="text-white font-bold text-lg">Click to Resume</p>
                                <p className="text-slate-400 text-sm mt-1">Lesson {currentLessonIndex + 1}: {currentLesson?.title}</p>
                            </div>
                        )}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                        <div className="h-1 w-full bg-slate-800 rounded-full mb-6">
                            <div className="h-full bg-primary-600 w-1/2 rounded-full"></div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <SkipBack className="text-white hover:text-primary-400 cursor-pointer" size={24} />
                                <button onClick={() => setIsPlaying(!isPlaying)}>
                                    {isPlaying ? (
                                        <Pause className="text-white fill-white" size={28} />
                                    ) : (
                                        <Play className="text-white fill-white" size={28} />
                                    )}
                                </button>
                                <SkipForward className="text-white hover:text-primary-400 cursor-pointer" size={24} />
                                <div className="text-slate-300 font-mono text-xs">
                                    <span>12:45</span>
                                    <span className="mx-1">/</span>
                                    <span>45:20</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <Settings className="text-slate-300 hover:text-white cursor-pointer" size={20} />
                                <Maximize className="text-slate-300 hover:text-white cursor-pointer" size={20} />
                            </div>
                        </div>
                    </div>
                </div>

                {showSidebar && (
                    <div className="w-96 bg-white flex flex-col border-l border-slate-200">
                        <div className="flex border-b border-slate-200">
                            {tabs.map((tab) => (
                                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 ${activeTab === tab.id ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50' : 'text-slate-400 hover:text-slate-600'}`}>
                                    <tab.icon size={14} />
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                        <div className="flex-1 overflow-y-auto p-4">
                            <AnimatePresence mode="wait">
                                {activeTab === 'lessons' ? (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                        {course.lessons?.map((lesson, i) => (
                                            <div key={lesson.id} onClick={() => handleLessonComplete(i)} className={`p-3 rounded-xl flex items-center gap-4 cursor-pointer mb-2 ${currentLessonIndex === i ? 'bg-primary-50 border border-primary-200' : 'hover:bg-slate-50'}`}>
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${lesson.is_completed ? 'bg-emerald-100 text-emerald-600' : currentLessonIndex === i ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-500'}`}>
                                                    {lesson.is_completed ? <CheckCircle2 size={16} /> : i + 1}
                                                </div>
                                                <div className="flex-1">
                                                    <p className={`text-sm font-medium ${currentLessonIndex === i ? 'text-primary-700' : 'text-slate-700'}`}>{lesson.title}</p>
                                                    <p className="text-xs text-slate-400">{lesson.duration}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </motion.div>
                                ) : activeTab === 'notes' ? (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                                            <p className="font-bold text-amber-800 text-sm">Take Notes</p>
                                        </div>
                                        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Write your notes..." className="w-full h-40 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm resize-none" />
                                        <Button onClick={saveNote} className="w-full gap-2"><Save size={16} /> Save</Button>
                                    </motion.div>
                                ) : (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center p-8">
                                        <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-500"><MessageSquare size={32} /></div>
                                        <p className="text-slate-900 font-bold text-sm">Discussion</p>
                                        <Button className="mt-4" size="sm">Start</Button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="p-4 border-t border-slate-200 bg-slate-50">
                            <Button variant="secondary" className="w-full">Next: {course.lessons?.[currentLessonIndex + 1]?.title || 'Complete'}</Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LearningPage;

