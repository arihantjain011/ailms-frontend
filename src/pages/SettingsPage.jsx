import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User, Mail, Lock, Bell, Shield, CreditCard, Trash2, Save, Check
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { useAuth } from '../contexts/AuthContext';

const SettingsPage = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: user?.name || 'Arihant Jain',
    email: user?.email || 'arihant@example.com',
    bio: 'Full Stack Developer & Aspiring UI Designer',
    location: 'New Delhi, India',
    website: 'github.com/arihant',
    twitter: '@arihant_jain',
  });

  const [notifications, setNotifications] = useState({
    emailCourseUpdates: true,
    emailPromotions: false,
    emailNewsletter: true,
    pushNewCourses: true,
    pushProgress: true,
    pushCommunity: false,
  });

  const handleSaveProfile = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      updateUser(profile);
      setTimeout(() => setSaved(false), 2000);
    }, 1000);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'security', label: 'Security', icon: Lock },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Settings</h1>
          <p className="text-slate-500 mt-1">Manage your account settings and preferences.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 shrink-0">
            <Card className="p-2">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${activeTab === tab.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-600 hover:bg-slate-50'
                      }`}
                  >
                    <tab.icon size={20} />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </Card>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6">
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <h2 className="text-xl font-bold text-slate-900 mb-6">Profile Information</h2>

                  <div className="flex items-center gap-6 mb-8">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 text-3xl font-display font-bold">
                        {profile.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <button className="absolute -bottom-2 -right-2 p-2 bg-primary-600 text-white rounded-xl shadow-lg hover:bg-primary-700 transition-colors">
                        <User size={16} />
                      </button>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{profile.name}</h3>
                      <p className="text-sm text-slate-500">{profile.email}</p>
                      <Badge variant="primary" className="mt-2">Premium Plan</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Full Name</label>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-slate-900"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Email</label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-slate-900"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-medium text-slate-700">Bio</label>
                      <textarea
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none text-slate-900"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Location</label>
                      <input
                        type="text"
                        value={profile.location}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-slate-900"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Website</label>
                      <input
                        type="text"
                        value={profile.website}
                        onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end mt-6">
                    <Button
                      onClick={handleSaveProfile}
                      isLoading={isSaving}
                      className="gap-2"
                    >
                      {saved ? <><Check size={18} /> Saved</> : <><Save size={18} /> Save Changes</>}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <h2 className="text-xl font-bold text-slate-900 mb-6">Notification Preferences</h2>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-4">Email Notifications</h3>
                      <div className="space-y-4">
                        {[
                          { key: 'emailCourseUpdates', label: 'Course Updates', desc: 'Get notified about new lessons and content' },
                          { key: 'emailPromotions', label: 'Promotions & Offers', desc: 'Receive special deals and discounts' },
                          { key: 'emailNewsletter', label: 'Weekly Newsletter', desc: 'Weekly digest of top courses' },
                        ].map((item) => (
                          <div key={item.key} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-slate-900">{item.label}</p>
                              <p className="text-sm text-slate-500">{item.desc}</p>
                            </div>
                            <button
                              onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })}
                              className={`relative w-12 h-6 rounded-full transition-colors ${notifications[item.key] ? 'bg-primary-600' : 'bg-slate-200'
                                }`}
                            >
                              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${notifications[item.key] ? 'left-7' : 'left-1'
                                }`} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-6">
                      <h3 className="font-semibold text-slate-900 mb-4">Push Notifications</h3>
                      <div className="space-y-4">
                        {[
                          { key: 'pushNewCourses', label: 'New Courses', desc: 'Alerts for new course releases' },
                          { key: 'pushProgress', label: 'Learning Progress', desc: 'Reminders to continue learning' },
                          { key: 'pushCommunity', label: 'Community Activity', desc: 'Replies and mentions' },
                        ].map((item) => (
                          <div key={item.key} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-slate-900">{item.label}</p>
                              <p className="text-sm text-slate-500">{item.desc}</p>
                            </div>
                            <button
                              onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })}
                              className={`relative w-12 h-6 rounded-full transition-colors ${notifications[item.key] ? 'bg-primary-600' : 'bg-slate-200'
                                }`}
                            >
                              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${notifications[item.key] ? 'left-7' : 'left-1'
                                }`} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'billing' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <h2 className="text-xl font-bold text-slate-900 mb-6">Billing & Subscription</h2>

                  <div className="bg-gradient-to-r from-primary-600 to-indigo-600 rounded-xl p-6 text-white mb-6">
                    <p className="text-primary-100 text-sm">Current Plan</p>
                    <h3 className="text-2xl font-bold mt-1">Premium</h3>
                    <p className="text-primary-100 mt-2">$29/month • Next billing: Feb 15, 2026</p>
                  </div>

                  <div className="space-y-4">
                    <Button variant="secondary" className="w-full">Manage Subscription</Button>
                    <Button variant="ghost" className="w-full text-red-600 hover:bg-red-50">Cancel Subscription</Button>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <h2 className="text-xl font-bold text-slate-900 mb-6">Security Settings</h2>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <p className="font-medium text-slate-900">Password</p>
                        <p className="text-sm text-slate-500">Last changed 30 days ago</p>
                      </div>
                      <Button variant="secondary" size="sm">Change</Button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <p className="font-medium text-slate-900">Two-Factor Authentication</p>
                        <p className="text-sm text-slate-500">Add an extra layer of security</p>
                      </div>
                      <Button variant="secondary" size="sm">Enable</Button>
                    </div>

                    <div className="border-t border-slate-100 pt-6">
                      <h3 className="font-semibold text-slate-900 mb-4">Danger Zone</h3>
                      <div className="flex items-center justify-between p-4 border border-red-200 bg-red-50 rounded-xl">
                        <div>
                          <p className="font-medium text-red-700">Delete Account</p>
                          <p className="text-sm text-red-600">Permanently delete your account and data</p>
                        </div>
                        <Button variant="danger" size="sm" className="gap-2">
                          <Trash2 size={16} /> Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;

