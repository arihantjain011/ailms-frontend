import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Download, Share2, Eye, Calendar, ExternalLink, Search } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';
import { mockCourses } from '../data/mockData';

const CertificatesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCert, setSelectedCert] = useState(null);
  const { user } = useAuth();

  // Generate certificates from mock courses (showing sample certificates for demo)
  const certificates = mockCourses
    .slice(0, 6)  // Show first 6 courses as sample certificates
    .map((course, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (index + 1) * 15);
      return {
        id: course.id,
        title: course.title,
        instructor: course.instructor_name,
        thumbnail: course.thumbnail,
        date: date.toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        credentialId: `EF-${course.id}-2026-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      };
    });

  const filteredCerts = certificates.filter(cert =>
    cert.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">Certificates</h1>
            <p className="text-slate-500 mt-1">Showcase your achievements and share your accomplishments.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-primary-50 p-3 rounded-xl">
              <Award className="text-primary-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{certificates.length}</p>
              <p className="text-sm text-slate-500">Certificates Earned</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Input
            placeholder="Search certificates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        </div>

        {/* Certificates Grid */}
        {filteredCerts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCerts.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group hover:border-slate-300 transition-all overflow-hidden" noPadding>
                  {/* Certificate Preview */}
                  <div className="relative h-40 bg-gradient-to-br from-primary-600 to-indigo-600 p-6 text-white">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-2">
                        <Award size={20} className="text-amber-400" />
                        <span className="text-xs font-bold uppercase tracking-widest">Certificate of Completion</span>
                      </div>
                      <h3 className="font-bold text-lg leading-tight line-clamp-2">{cert.title}</h3>
                    </div>
                  </div>

                  {/* Certificate Details */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                      <Calendar size={14} />
                      <span>Issued on {cert.date}</span>
                    </div>
                    <p className="text-xs text-slate-400 font-mono mb-4">ID: {cert.credentialId}</p>
                    
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1 gap-2"
                        onClick={() => setSelectedCert(cert)}
                      >
                        <Eye size={16} /> View
                      </Button>
                      <Button size="sm" variant="secondary" className="gap-2">
                        <Download size={16} />
                      </Button>
                      <Button size="sm" variant="ghost" className="gap-2">
                        <Share2 size={16} />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card>
            <EmptyState
              icon="certificate"
              title="No certificates yet"
              description="Complete courses to earn certificates and showcase your achievements."
            />
          </Card>
        )}
      </div>

      {/* Certificate Modal */}
      <Modal
        isOpen={!!selectedCert}
        onClose={() => setSelectedCert(null)}
        title="Certificate Details"
        size="lg"
      >
        {selectedCert && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary-600 to-indigo-600 rounded-xl p-8 text-white text-center">
              <Award size={48} className="mx-auto mb-4 text-amber-400" />
              <h3 className="text-2xl font-bold mb-2">Certificate of Completion</h3>
              <p className="text-primary-100">This is to certify that</p>
              <p className="text-3xl font-display font-bold my-4">{user?.name}</p>
              <p className="text-primary-100">has successfully completed</p>
              <p className="text-xl font-semibold mt-2">{selectedCert.title}</p>
            </div>
            
            <div className="flex justify-between items-center text-sm">
              <div>
                <p className="text-slate-500">Issue Date</p>
                <p className="font-semibold">{selectedCert.date}</p>
              </div>
              <div>
                <p className="text-slate-500">Credential ID</p>
                <p className="font-mono font-semibold">{selectedCert.credentialId}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 gap-2">
                <Download size={18} /> Download PDF
              </Button>
              <Button variant="secondary" className="flex-1 gap-2">
                <ExternalLink size={18} /> Verify
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default CertificatesPage;

