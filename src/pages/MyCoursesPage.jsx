import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, Grid, List, Clock, PlayCircle, BookOpen } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';
import EmptyState from '../components/ui/EmptyState';
import { useAuth } from '../contexts/AuthContext';
import { mockCourses } from '../data/mockData';

const MyCoursesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [filter, setFilter] = useState('all');
  const { user } = useAuth();
  const navigate = useNavigate();

  const enrolledCourses = mockCourses.filter(c => 
    user?.enrolledCourses?.includes(c.id)
  );

  const filteredCourses = enrolledCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === 'all') return matchesSearch;
    if (filter === 'in-progress') return matchesSearch && course.progress > 0 && course.progress < 100;
    if (filter === 'completed') return matchesSearch && course.progress === 100;
    return matchesSearch;
  });

  const stats = [
    { label: 'In Progress', value: enrolledCourses.filter(c => c.progress > 0 && c.progress < 100).length, icon: BookOpen, color: 'bg-blue-50 text-blue-600' },
    { label: 'Completed', value: enrolledCourses.filter(c => c.progress === 100).length, icon: Clock, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Total Enrolled', value: enrolledCourses.length, icon: PlayCircle, color: 'bg-primary-50 text-primary-600' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">My Courses</h1>
          <p className="text-slate-500 mt-1">Track your learning progress and continue where you left off.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Input
              placeholder="Search your courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            >
              <option value="all">All Courses</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <div className="flex border border-slate-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 ${viewMode === 'grid' ? 'bg-primary-50 text-primary-600' : 'bg-white text-slate-400 hover:bg-slate-50'}`}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 ${viewMode === 'list' ? 'bg-primary-50 text-primary-600' : 'bg-white text-slate-400 hover:bg-slate-50'}`}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Courses */}
        {filteredCourses.length > 0 ? (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredCourses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card 
                  className={`group cursor-pointer hover:border-slate-300 transition-all ${viewMode === 'list' ? 'flex gap-6 p-4' : ''}`}
                  noPadding={viewMode === 'grid'}
                >
                  <Link to={`/course/${course.id}`}>
                    <div className={viewMode === 'grid' ? '' : 'w-56 h-36 rounded-xl overflow-hidden shrink-0'}>
                      <img 
                        src={course.thumbnail} 
                        alt={course.title} 
                        className={`${viewMode === 'grid' ? 'w-full h-48' : 'w-full h-full'} object-cover group-hover:scale-105 transition-transform duration-500`} 
                      />
                    </div>
                  </Link>
                  <div className={`${viewMode === 'grid' ? 'p-6' : 'flex-1 flex flex-col justify-between py-2'}`}>
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant={course.progress === 100 ? 'success' : 'primary'}>
                          {course.progress === 100 ? 'Completed' : 'In Progress'}
                        </Badge>
                        <span className="text-xs font-bold text-slate-400 uppercase">{course.category}</span>
                      </div>
                      <Link to={`/course/${course.id}`}>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors line-clamp-1">
                          {course.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-slate-500 mt-1">{course.instructor}</p>
                    </div>

                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-slate-600">{course.progress}% Complete</span>
                        <span className="text-xs font-medium text-slate-400">{course.lessons} lessons</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 0.8 }}
                          className={`h-full rounded-full ${course.progress === 100 ? 'bg-emerald-500' : 'bg-primary-600'}`}
                        />
                      </div>
                    </div>

                    <Link to={`/learning/${course.id}`} className={`${viewMode === 'list' ? 'mt-0' : 'mt-4'}`}>
                      <button className={`w-full ${viewMode === 'list' ? '' : 'text-sm'} font-semibold text-primary-600 hover:text-primary-700`}>
                        {course.progress === 100 ? 'Review Course' : 'Continue Learning'}
                      </button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card>
            <EmptyState
              icon="courses"
              title="No courses found"
              description={searchTerm || filter !== 'all' ? "Try adjusting your search or filters" : "Start exploring courses and enroll to begin your learning journey"}
              actionLabel={!searchTerm && filter === 'all' ? "Browse Courses" : undefined}
              onAction={!searchTerm && filter === 'all' ? () => navigate('/courses') : undefined}
            />
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default MyCoursesPage;

