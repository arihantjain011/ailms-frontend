import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Building, Users, Globe, Shield, BarChart3, HeadphonesIcon, BookOpen } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const features = [
    {
        icon: Users,
        title: "Unlimited Team Members",
        description: "Add as many team members as you need with no per-user fees."
    },
    {
        icon: BookOpen,
        title: "Custom Learning Paths",
        description: "Create tailored learning journeys specific to your organization's needs."
    },
    {
        icon: BarChart3,
        title: "Advanced Analytics",
        description: "Track progress, engagement, and ROI with detailed reporting dashboards."
    },
    {
        icon: Shield,
        title: "Enterprise Security",
        description: "SSO, SAML, and advanced security features to keep your data safe."
    },
    {
        icon: Globe,
        title: "Custom Branding",
        description: "White-label the platform with your company's branding and identity."
    },
    {
        icon: HeadphonesIcon,
        title: "Dedicated Support",
        description: "24/7 priority support with a dedicated success manager."
    }
];

const testimonials = [
    {
        company: "TechCorp",
        logo: "🏢",
        quote: "EduFlow transformed how our entire organization learns. The ROI has been incredible.",
        author: "Sarah Johnson",
        role: "CTO"
    },
    {
        company: "Global Inc",
        logo: "🌍",
        quote: "The custom learning paths helped us upskill 500+ employees in record time.",
        author: "Michael Chen",
        role: "VP of Learning"
    },
    {
        company: "StartupXYZ",
        logo: "🚀",
        quote: "Best investment we've made in our team's professional development.",
        author: "Emily Davis",
        role: "Head of HR"
    }
];

const EnterprisePage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', company: '', employees: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your interest! Our team will contact you soon.');
    };

    return (
        <MainLayout>
            {/* Hero Section */}
            <section className="bg-indigo-900 pt-24 pb-32 text-white relative overflow-hidden">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <Badge className="bg-white/10 text-white border-white/20 mb-6">For Organizations</Badge>
<h1 className="text-4xl md:text-6xl font-display font-bold mb-6 text-white">
                            Empower your organization with <span className="text-indigo-400">enterprise learning</span>
                        </h1>
                        <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
                            Scale learning across your entire organization with custom solutions, advanced analytics, and dedicated support.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" className="gap-2 bg-white text-indigo-900 hover:bg-indigo-50 border-none">
                                Request Demo <ArrowRight size={20} />
                            </Button>
                            <Button size="lg" className="gap-2 border-white bg-transparent border-2 text-white hover:bg-white/10">
                                Contact Sales
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 bg-white border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "500+", label: "Enterprise Clients" },
                            { value: "2M+", label: "Learners" },
                            { value: "50M+", label: "Hours of Learning" },
                            { value: "98%", label: "Customer Satisfaction" }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">{stat.value}</div>
                                <div className="text-slate-500 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                            Everything you need to scale learning
                        </h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            Powerful features designed for enterprise-scale learning and development.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full hover:shadow-lg transition-shadow">
                                    <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                                        <feature.icon className="text-primary-600" size={28} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                    <p className="text-slate-600">{feature.description}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                            Trusted by industry leaders
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full">
                                    <div className="text-4xl mb-6">{testimonial.logo}</div>
                                    <p className="text-slate-600 mb-6 italic">"{testimonial.quote}"</p>
                                    <div className="pt-4 border-t border-slate-100">
                                        <p className="font-bold text-slate-900">{testimonial.author}</p>
                                        <p className="text-sm text-slate-500">{testimonial.role}, {testimonial.company}</p>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Form */}
            <section className="py-24 bg-indigo-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                                Ready to transform your organization's learning?
                            </h2>
                            <p className="text-indigo-200 text-lg mb-8">
                                Get a personalized demo and see how EduFlow can help your team grow.
                            </p>
                            <div className="space-y-4">
                                {[
                                    "Customized learning paths for your industry",
                                    "Dedicated success manager",
                                    "Flexible deployment options",
                                    "Competitive enterprise pricing"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <Check className="text-emerald-400" size={20} />
                                        <span className="text-indigo-50">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="p-8">
                                <h3 className="text-2xl font-bold text-slate-900 mb-6">Request a Demo</h3>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            placeholder="Your name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                        <Input
                                            placeholder="Work email"
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <Input
                                        placeholder="Company name"
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    />
                                    <select
                                        className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                                        value={formData.employees}
                                        onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                                    >
                                        <option value="">Number of employees</option>
                                        <option value="1-50">1-50</option>
                                        <option value="51-200">51-200</option>
                                        <option value="201-500">201-500</option>
                                        <option value="500+">500+</option>
                                    </select>
                                    <Button type="submit" className="w-full h-12">
                                        Request Demo
                                    </Button>
                                    <p className="text-xs text-slate-500 text-center">
                                        No credit card required. We'll be in touch within 24 hours.
                                    </p>
                                </form>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
};

export default EnterprisePage;

