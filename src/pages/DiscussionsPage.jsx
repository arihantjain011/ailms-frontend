import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Search, Plus, ThumbsUp, MessageCircle, Clock, User } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const discussions = [
    {
        id: 1,
        title: "How to handle state management in large React applications?",
        content: "I'm working on a large-scale React application and struggling with state management. Should I use Redux, Zustand, or React Query? What are the pros and cons of each approach?",
        author: "Raj Patel",
        avatar: "https://i.pravatar.cc/150?img=11",
        course: "Mastering React & Framer Motion",
        replies: 12,
        likes: 24,
        time: "2 hours ago",
        tags: ["React", "State Management", "Redux"]
    },
    {
        id: 2,
        title: "Best practices for Next.js API routes",
        content: "What are the recommended patterns for structuring API routes in Next.js? Should I use the App Router or Pages Router for new projects?",
        author: "Priya Sharma",
        avatar: "https://i.pravatar.cc/150?img=5",
        course: "Full Stack Development with Next.js",
        replies: 8,
        likes: 15,
        time: "5 hours ago",
        tags: ["Next.js", "API", "Backend"]
    },
    {
        id: 3,
        title: "Understanding useEffect cleanup functions",
        content: "Can someone explain when and why we need to use cleanup functions in useEffect? I'm having trouble understanding the timing of when they run.",
        author: "Vikram Singh",
        avatar: "https://i.pravatar.cc/150?img=13",
        course: "Mastering React & Framer Motion",
        replies: 6,
        likes: 18,
        time: "1 day ago",
        tags: ["React", "useEffect", "Hooks"]
    },
    {
        id: 4,
        title: "How to implement dark mode with Tailwind CSS?",
        content: "What's the best approach to implement dark mode in a Tailwind CSS project? Should I use the class strategy or media strategy?",
        author: "Anjali Gupta",
        avatar: "https://i.pravatar.cc/150?img=9",
        course: "Advanced Tailwind CSS Techniques",
        replies: 9,
        likes: 21,
        time: "2 days ago",
        tags: ["Tailwind", "CSS", "Dark Mode"]
    },
    {
        id: 5,
        title: "Machine Learning project ideas for beginners",
        content: "I'm just starting with machine learning. What are some good beginner-friendly projects I can build to practice my skills?",
        author: "Dr. Amit Kumar",
        avatar: "https://i.pravatar.cc/150?img=12",
        course: "Python for Data Science & Machine Learning",
        replies: 15,
        likes: 32,
        time: "3 days ago",
        tags: ["Python", "Machine Learning", "Beginner"]
    },
    {
        id: 6,
        title: "Figma design system best practices",
        content: "How do you organize a design system in Figma? Any tips for maintaining consistency across large projects?",
        author: "Sanjay Reddy",
        avatar: "https://i.pravatar.cc/150?img=8",
        course: "UI/UX Design for SaaS Products",
        replies: 7,
        likes: 19,
        time: "4 days ago",
        tags: ["Figma", "Design System", "UI/UX"]
    }
];

const popularTags = [
    { name: "React", count: 45 },
    { name: "JavaScript", count: 38 },
    { name: "Next.js", count: 27 },
    { name: "Python", count: 24 },
    { name: "Tailwind", count: 21 },
    { name: "UI/UX", count: 18 }
];

const DiscussionsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTag, setSelectedTag] = useState('all');

    const filteredDiscussions = discussions.filter(discussion => {
        const matchesSearch = discussion.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            discussion.content.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTag = selectedTag === 'all' || discussion.tags.includes(selectedTag);
        return matchesSearch && matchesTag;
    });

    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl font-display font-bold text-slate-900">Discussions</h1>
                    <p className="text-slate-500 mt-1">Connect with fellow learners and discuss course-related topics</p>
                </motion.div>

                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <Input
                            placeholder="Search discussions..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    </div>
                    <Button className="gap-2">
                        <Plus size={18} />
                        New Discussion
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Discussions List */}
                    <div className="lg:col-span-3 space-y-4">
                        {filteredDiscussions.length > 0 ? (
                            filteredDiscussions.map((discussion, i) => (
                                <motion.div
                                    key={discussion.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <Card className="hover:shadow-md transition-all cursor-pointer">
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-4">
                                                <img 
                                                    src={discussion.avatar} 
                                                    alt={discussion.author} 
                                                    className="w-10 h-10 rounded-full object-cover"
                                                />
                                                <div className="flex-1">
                                                    <h3 className="font-bold text-slate-900 hover:text-primary-600 transition-colors line-clamp-2">
                                                        {discussion.title}
                                                    </h3>
                                                    <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
                                                        <span className="font-medium">{discussion.author}</span>
                                                        <span>•</span>
                                                        <span>{discussion.course}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <p className="text-slate-600 text-sm line-clamp-2 ml-14">
                                                {discussion.content}
                                            </p>
                                            
                                            <div className="flex flex-wrap gap-2 ml-14">
                                                {discussion.tags.map((tag) => (
                                                    <button
                                                        key={tag}
                                                        onClick={() => setSelectedTag(tag === selectedTag ? 'all' : tag)}
                                                        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                                                            selectedTag === tag
                                                                ? 'bg-primary-600 text-white'
                                                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                                        }`}
                                                    >
                                                        {tag}
                                                    </button>
                                                ))}
                                            </div>
                                            
                                            <div className="flex items-center gap-6 ml-14 text-sm text-slate-500">
                                                <div className="flex items-center gap-1">
                                                    <ThumbsUp size={16} />
                                                    <span>{discussion.likes}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <MessageCircle size={16} />
                                                    <span>{discussion.replies} replies</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock size={16} />
                                                    <span>{discussion.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))
                        ) : (
                            <Card className="text-center py-12">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <MessageSquare size={32} className="text-slate-400" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">No discussions found</h3>
                                <p className="text-slate-500 mb-4">Try adjusting your search or filters</p>
                            </Card>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Popular Tags */}
                        <Card>
                            <h3 className="font-bold text-slate-900 mb-4">Popular Tags</h3>
                            <div className="space-y-2">
                                <button
                                    onClick={() => setSelectedTag('all')}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        selectedTag === 'all'
                                            ? 'bg-primary-50 text-primary-600'
                                            : 'text-slate-600 hover:bg-slate-50'
                                    }`}
                                >
                                    All Topics
                                </button>
                                {popularTags.map((tag) => (
                                    <button
                                        key={tag.name}
                                        onClick={() => setSelectedTag(tag.name === selectedTag ? 'all' : tag.name)}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex justify-between ${
                                            selectedTag === tag.name
                                                ? 'bg-primary-50 text-primary-600'
                                                : 'text-slate-600 hover:bg-slate-50'
                                        }`}
                                    >
                                        <span>{tag.name}</span>
                                        <span className="text-slate-400">{tag.count}</span>
                                    </button>
                                ))}
                            </div>
                        </Card>

                        {/* Guidelines */}
                        <Card>
                            <h3 className="font-bold text-slate-900 mb-4">Discussion Guidelines</h3>
                            <ul className="space-y-3 text-sm text-slate-600">
                                <li className="flex items-start gap-2">
                                    <span className="text-primary-600 font-bold">1.</span>
                                    Be respectful and constructive
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary-600 font-bold">2.</span>
                                    Stay on topic
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary-600 font-bold">3.</span>
                                    Don't share code snippets with sensitive data
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary-600 font-bold">4.</span>
                                    Search before posting
                                </li>
                            </ul>
                        </Card>

                        {/* Stats */}
                        <Card>
                            <h3 className="font-bold text-slate-900 mb-4">Community Stats</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Active Discussions</span>
                                    <span className="font-bold text-slate-900">1,234</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Total Replies</span>
                                    <span className="font-bold text-slate-900">8,567</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Members</span>
                                    <span className="font-bold text-slate-900">5,432</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default DiscussionsPage;

