import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, Users, Clock } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import { mockCourses } from '../data/mockData';

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    setTimeout(() => {
      setCourses(mockCourses);
      setIsLoading(false);
    }, 500);
  }, []);

  const categories = ['All', 'Development', 'Design', 'Business', 'Marketing', 'Data Science', 'Security'];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <MainLayout>
      <section className="bg-white border-b border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Master Your Craft</h1>
          <p className="text-lg text-slate-600 max-w-2xl">Browse through our curated list of professional courses.</p>
          <div className="mt-10 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full md:max-w-md">
              <Input
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 rounded-2xl"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-2xl text-sm font-bold ${
                    activeCategory === cat ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-slate-50 min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-slate-500 uppercase mb-8">{filteredCourses.length} Results</p>
          {isLoading ? (
            <div className="text-center py-24">
              <div className="inline-block w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="h-full flex flex-col group cursor-pointer" noPadding>
                  <Link to={`/course/${course.id}`}>
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </Link>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-1.5 text-amber-500 mb-3">
                      <Star size={14} fill="currentColor" />
                      <span className="text-xs font-bold text-slate-900">{course.rating}</span>
                    </div>
                    <Link to={`/course/${course.id}`}>
                      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600">
                        {course.title}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-3 mt-4 text-slate-500 text-xs">
                      <div className="flex items-center gap-1">
                        <Users size={14} /> {course.students_count}+
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} /> {course.duration}
                      </div>
                    </div>
                    <div className="mt-auto pt-5 flex justify-between items-center">
                      <div className="text-xl font-bold text-slate-900">${course.price}</div>
                      <Link to={`/course/${course.id}`} className="text-sm font-bold text-primary-600">
                        Learn More
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
};

export default CoursesPage;

