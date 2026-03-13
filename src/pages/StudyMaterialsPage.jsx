import { motion } from 'framer-motion';
import { FileText, Download, BookOpen, Code, Database, Globe, Palette, Cpu, PlayCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const enrolledCourses = [
    {
        id: 1,
        title: "Mastering React & Framer Motion",
        instructor: "Aditya Sharma",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
        category: "Development",
        progress: 65,
        lessons: 27,
        total_lessons: 42,
        level: "Intermediate"
    },
    {
        id: 2,
        title: "UI/UX Design for SaaS Products",
        instructor: "Sneha Patel",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
        category: "Design",
        progress: 30,
        lessons: 8,
        total_lessons: 28,
        level: "All Levels"
    },
    {
        id: 3,
        title: "Full Stack Development with Next.js",
        instructor: "Rohan Desai",
        thumbnail: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800",
        category: "Development",
        progress: 100,
        lessons: 56,
        total_lessons: 56,
        level: "Intermediate"
    },
    {
        id: 4,
        title: "Python for Data Science & Machine Learning",
        instructor: "Dr. Kavita Reddy",
        thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=800",
        category: "Data Science",
        progress: 45,
        lessons: 38,
        total_lessons: 84,
        level: "Beginner"
    }
];

const studyMaterials = [
    { id: 1, title: "React Complete Guide", description: "Comprehensive guide to React hooks, components, and best practices", category: "Frontend", icon: Code, file: "/pdfs/react-guide.pdf", size: "2.4 MB", pages: 156 },
    { id: 2, title: "JavaScript Essentials", description: "Master modern JavaScript from basics to advanced concepts", category: "Programming", icon: Code, file: "/pdfs/javascript-essentials.pdf", size: "1.8 MB", pages: 124 },
    { id: 3, title: "Node.js Backend Development", description: "Build scalable APIs and backend services with Node.js", category: "Backend", icon: Database, file: "/pdfs/nodejs-backend.pdf", size: "3.1 MB", pages: 198 },
    { id: 4, title: "UI/UX Design Principles", description: "Learn design fundamentals and user experience best practices", category: "Design", icon: Palette, file: "/pdfs/uiux-design.pdf", size: "4.2 MB", pages: 245 },
    { id: 5, title: "Python for Data Science", description: "Python fundamentals with data analysis and visualization", category: "Data Science", icon: Cpu, file: "/pdfs/python-datascience.pdf", size: "2.9 MB", pages: 178 },
    { id: 6, title: "Web Security Guide", description: "Essential security practices for modern web applications", category: "Security", icon: Globe, file: "/pdfs/web-security.pdf", size: "1.5 MB", pages: 89 },
    { id: 7, title: "TypeScript Deep Dive", description: "Advanced TypeScript patterns and type system mastery", category: "Frontend", icon: Code, file: "/pdfs/typescript-deepdive.pdf", size: "2.1 MB", pages: 134 },
    { id: 8, title: "MongoDB Complete Reference", description: "Everything you need to know about MongoDB database design", category: "Database", icon: Database, file: "/pdfs/mongodb-reference.pdf", size: "2.7 MB", pages: 167 }
];

const StudyMaterialsPage = () => {
    const handleDownload = (material) => {
        const content = `${material.title}\n\n${material.description}\n\nCategory: ${material.category}\nPages: ${material.pages}\n\nThis is a demo study material file.`;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = material.file.split('/').pop().replace('.pdf', '.txt');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-3xl font-display font-bold text-slate-900">My Study Materials</h1>
                    <p className="text-slate-500 mt-1 font-medium">Continue learning with your enrolled courses and access downloadable resources</p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <PlayCircle className="text-primary-600" size={24} />
                        My Enrolled Courses
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {enrolledCourses.map((course, i) => (
                            <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (i * 0.05) }}>
                                <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1 overflow-hidden">
                                    <div className="relative">
                                        <img src={course.thumbnail} alt={course.title} className="w-full h-32 object-cover" />
                                        {course.progress === 100 && (
                                            <div className="absolute top-2 right-2 bg-emerald-500 text-white p-1 rounded-full">
                                                <CheckCircle size={16} />
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <Badge variant={course.progress === 100 ? 'success' : 'primary'}>
                                                {course.progress === 100 ? 'Completed' : 'In Progress'}
                                            </Badge>
                                            <span className="text-xs font-bold text-slate-400 uppercase">{course.category}</span>
                                        </div>
                                        <h3 className="font-bold text-slate-900 text-sm mb-1 line-clamp-2">{course.title}</h3>
                                        <p className="text-xs text-slate-500 mb-3">{course.instructor}</p>
                                        <div className="mb-3">
                                            <div className="flex justify-between items-center mb-1">
                                                <span className="text-xs font-bold text-slate-600">{course.progress}% Complete</span>
                                                <span className="text-xs text-slate-400">{course.lessons}/{course.total_lessons} lessons</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                                <motion.div initial={{ width: 0 }} animate={{ width: `${course.progress}%` }} transition={{ duration: 0.8, delay: 0.5 }} className={`h-full rounded-full ${course.progress === 100 ? 'bg-emerald-500' : 'bg-primary-600'}`} />
                                            </div>
                                        <Link to={`/learning/${course.id}`}>
                                            <Button variant="secondary" className="w-full text-sm">
                                                {course.progress === 100 ? 'Review Course' : 'Continue Learning'}
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <FileText className="text-primary-600" size={24} />
                        Downloadable Resources
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        <Card className="flex items-center gap-4">
                            <div className="bg-primary-50 p-3 rounded-2xl"><FileText className="text-primary-600" size={24} /></div>
                            <div><p className="text-2xl font-bold text-slate-900">{studyMaterials.length}</p><p className="text-sm font-medium text-slate-500">Total Materials</p></div>
                        </Card>
                        <Card className="flex items-center gap-4">
                            <div className="bg-blue-50 p-3 rounded-2xl"><BookOpen className="text-blue-600" size={24} /></div>
                            <div><p className="text-2xl font-bold text-slate-900">1,291</p><p className="text-sm font-medium text-slate-500">Total Pages</p></div>
                        </Card>
                        <Card className="flex items-center gap-4">
                            <div className="bg-emerald-50 p-3 rounded-2xl"><Download className="text-emerald-600" size={24} /></div>
                            <div><p className="text-2xl font-bold text-slate-900">18.7 MB</p><p className="text-sm font-medium text-slate-500">Total Size</p></div>
                        </Card>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {studyMaterials.map((material, i) => (
                            <motion.div key={material.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + (i * 0.05) }}>
                                <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1">
                                    <div className="flex flex-col h-full">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="bg-primary-50 p-3 rounded-xl"><material.icon className="text-primary-600" size={24} /></div>
                                            <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">{material.category}</span>
                                        </div>
                                        <h3 className="font-bold text-slate-900 mb-2">{material.title}</h3>
                                        <p className="text-sm text-slate-500 flex-1 mb-4">{material.description}</p>
                                        <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                                            <span>{material.pages} pages</span>
                                            <span>{material.size}</span>
                                        </div>
                                        <Button variant="secondary" className="w-full gap-2" onClick={() => handleDownload(material)}>
                                            <Download size={16} />Download
                                        </Button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </DashboardLayout>
    );
};

export default StudyMaterialsPage;
