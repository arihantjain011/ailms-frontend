import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Users, BookOpen, Filter, MessageSquare, ExternalLink, Award } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const mentors = [
    {
        id: 1,
        name: "Raj Patel",
        role: "Senior Software Engineer",
        company: "Google",
        image: "https://i.pravatar.cc/150?img=11",
        rating: 4.9,
        students: "45,000+",
        courses: 12,
        reviews: 3200,
        expertise: ["React", "JavaScript", "Node.js"],
        bio: "Passionate developer with 10+ years of experience at Google. Taught over 100,000 students globally."
    },
    {
        id: 2,
        name: "Priya Sharma",
        role: "Lead Product Designer",
        company: "Flipkart",
        image: "https://i.pravatar.cc/150?img=5",
        rating: 4.8,
        students: "32,000+",
        courses: 8,
        reviews: 2100,
        expertise: ["UI/UX Design", "Figma", "Product Design"],
        bio: "Award-winning designer with experience at top Indian tech companies. Passionate about creating intuitive user experiences."
    },
    {
        id: 3,
        name: "Dr. Amit Kumar",
        role: "Data Scientist",
        company: "Microsoft",
        image: "https://i.pravatar.cc/150?img=12",
        rating: 4.9,
        students: "28,000+",
        courses: 6,
        reviews: 1850,
        expertise: ["Python", "Machine Learning", "Data Science"],
        bio: "PhD in Computer Science with expertise in machine learning and AI. Making complex topics accessible to everyone."
    },
    {
        id: 4,
        name: "Vikram Singh",
        role: "Full Stack Developer",
        company: "Amazon",
        image: "https://i.pravatar.cc/150?img=13",
        rating: 4.7,
        students: "22,000+",
        courses: 10,
        reviews: 1500,
        expertise: ["Next.js", "Node.js", "TypeScript"],
        bio: "Building scalable applications at scale. Love teaching practical skills that you can apply immediately."
    },
    {
        id: 5,
        name: "Anjali Gupta",
        role: "VP of Product",
        company: "Paytm",
        image: "https://i.pravatar.cc/150?img=9",
        rating: 4.8,
        students: "18,000+",
        courses: 5,
        reviews: 980,
        expertise: ["Product Management", "Strategy", "Leadership"],
        bio: "Experienced product leader with a track record of building successful products. Passionate about mentoring."
    },
    {
        id: 6,
        name: "Sanjay Reddy",
        role: "Design Director",
        company: "Swiggy",
        image: "https://i.pravatar.cc/150?img=8",
        rating: 4.9,
        students: "35,000+",
        courses: 7,
        reviews: 2400,
        expertise: ["Figma", "UI Design", "Design Systems"],
        bio: "Design leader who believes great design can change the world. Teaching practical design skills."
    }
];

const MentorsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedExpertise, setSelectedExpertise] = useState('All');

    const expertiseFilters = ['All', 'React', 'JavaScript', 'UI/UX Design', 'Python', 'Next.js', 'Product Management', 'Figma'];

    const filteredMentors = mentors.filter(mentor => {
        const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            mentor.expertise.some(e => e.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesExpertise = selectedExpertise === 'All' || mentor.expertise.includes(selectedExpertise);
        return matchesSearch && matchesExpertise;
    });

    return (
        <MainLayout>
            <section className="bg-gradient-to-b from-primary-600 to-primary-800 pt-24 pb-32 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-display font-bold mb-6 text-primary-50"
                    >
                        Learn from Industry Experts
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-primary-100 max-w-2xl mx-auto"
                    >
                        Connect with world-class instructors who have worked at leading tech companies.
                    </motion.p>
                </div>
            </section>

            <section className="py-16 bg-slate-50 -mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
                        <div className="relative w-full md:w-96">
                            <Input
                                placeholder="Search by name or skill..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        </div>
                        <div className="flex gap-2 flex-wrap justify-center">
                            {expertiseFilters.map((exp) => (
                                <button
                                    key={exp}
                                    onClick={() => setSelectedExpertise(exp)}
                                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                                        selectedExpertise === exp
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                                    }`}
                                >
                                    {exp}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredMentors.map((mentor, i) => (
                            <motion.div
                                key={mentor.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full hover:shadow-lg transition-shadow">
                                    <div className="flex items-start gap-4 mb-4">
                                        <img src={mentor.image} alt={mentor.name} className="w-20 h-20 rounded-2xl object-cover" />
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg text-slate-900">{mentor.name}</h3>
                                            <p className="text-primary-600 font-medium text-sm">{mentor.role}</p>
                                            <p className="text-slate-500 text-sm">{mentor.company}</p>
                                        </div>
                                    </div>
                                    
                                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">{mentor.bio}</p>
                                    
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {mentor.expertise.map((skill) => (
                                            <Badge key={skill} variant="primary">{skill}</Badge>
                                        ))}
                                    </div>
                                    
                                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                        <div className="flex items-center gap-4 text-sm text-slate-500">
                                            <div className="flex items-center gap-1">
                                                <Star className="text-amber-400" size={16} fill="currentColor" />
                                                <span className="font-bold text-slate-900">{mentor.rating}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Users size={16} />
                                                <span>{mentor.students}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <BookOpen size={16} />
                                                <span>{mentor.courses} courses</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <Button variant="secondary" className="w-full mt-4 gap-2">
                                        <MessageSquare size={16} /> View Profile
                                    </Button>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </MainLayout>
    );
};

export default MentorsPage;

