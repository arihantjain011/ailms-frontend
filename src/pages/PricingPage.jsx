import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Zap, Building, Star } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const plans = [
    {
        name: "Free",
        price: 0,
        period: "forever",
        description: "Perfect for getting started",
        features: [
            { name: "Access to free courses", included: true },
            { name: "Basic progress tracking", included: true },
            { name: "Community forum access", included: true },
            { name: "Course certificates", included: false },
            { name: "Downloadable resources", included: false },
            { name: "Mentor support", included: false },
            { name: "Offline access", included: false },
        ],
        cta: "Get Started",
        popular: false,
    },
    {
        name: "Pro",
        price: 29,
        period: "month",
        description: "Best for serious learners",
        features: [
            { name: "Access to all courses", included: true },
            { name: "Advanced progress tracking", included: true },
            { name: "Community forum access", included: true },
            { name: "Course certificates", included: true },
            { name: "Downloadable resources", included: true },
            { name: "Mentor support", included: false },
            { name: "Offline access", included: true },
        ],
        cta: "Start Free Trial",
        popular: true,
    },
    {
        name: "Enterprise",
        price: 99,
        period: "month",
        description: "For teams and organizations",
        features: [
            { name: "Everything in Pro", included: true },
            { name: "Unlimited team members", included: true },
            { name: "Admin dashboard", included: true },
            { name: "Custom learning paths", included: true },
            { name: "API access", included: true },
            { name: "Dedicated mentor support", included: true },
            { name: "Custom integrations", included: true },
        ],
        cta: "Contact Sales",
        popular: false,
    },
];

const faqs = [
    {
        question: "Can I switch plans later?",
        answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle."
    },
    {
        question: "Is there a free trial?",
        answer: "Yes, our Pro plan comes with a 14-day free trial. No credit card required to start."
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards, PayPal, and wire transfers for Enterprise plans."
    },
    {
        question: "Can I cancel my subscription?",
        answer: "You can cancel your subscription at any time. You'll continue to have access until the end of your billing period."
    },
    {
        question: "Do you offer refunds?",
        answer: "Yes, we offer a 30-day money-back guarantee for all paid plans. No questions asked."
    },
];

const PricingPage = () => {
    const [billingCycle, setBillingCycle] = useState('monthly');

    return (
        <MainLayout>
            {/* Hero Section */}
            <section className="bg-indigo-900 pt-24 pb-32 text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full -z-0 opacity-10">

                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Badge className="bg-white/10 text-white border-white/20 mb-6">Simple Pricing</Badge>
<h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                            Choose the plan that fits your needs
                        </h1>
                        <p className="text-xl text-indigo-100 max-w-2xl mx-auto mb-8">
                            Start free and scale as you grow. No hidden fees, cancel anytime.
                        </p>

                        {/* Billing Toggle */}
                        <div className="flex items-center justify-center gap-4">
                            <span className={`text-sm font-semibold ${billingCycle === 'monthly' ? 'text-white' : 'text-indigo-300'}`}>Monthly</span>
                            <button
                                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                                className="relative w-14 h-7 bg-indigo-500 rounded-full transition-colors"
                            >
                                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${billingCycle === 'yearly' ? 'left-8' : 'left-1'}`} />
                            </button>
                            <span className={`text-sm font-semibold ${billingCycle === 'yearly' ? 'text-white' : 'text-indigo-300'}`}>
                                Yearly <span className="text-emerald-400 text-xs ml-1 font-bold">Save 20%</span>
                            </span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="py-16 bg-slate-50 -mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {plans.map((plan, i) => (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="h-full"
                            >
                                <Card className={`h-full relative transition-all duration-300 ${plan.popular ? 'border-indigo-600/50 shadow-lg shadow-indigo-50' : 'hover:border-slate-300'}`}>
                                    <div className="text-center mb-6">
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                                        <p className="text-slate-500 text-sm">{plan.description}</p>
                                    </div>
                                    <div className="text-center mb-6">
                                        <span className="text-4xl font-display font-bold text-slate-900">
                                            ${billingCycle === 'yearly' ? Math.round(plan.price * 0.8) : plan.price}
                                        </span>
                                        <span className="text-slate-500">/{plan.period}</span>
                                    </div>
                                    <Button
                                        className="w-full mb-6"
                                        variant={plan.popular ? 'primary' : 'secondary'}
                                    >
                                        {plan.cta}
                                    </Button>
                                    <div className="space-y-3">
                                        {plan.features.map((feature, j) => (
                                            <div key={j} className="flex items-center gap-3">
                                                {feature.included ? (
                                                    <Check size={18} className="text-emerald-500" />
                                                ) : (
                                                    <X size={18} className="text-slate-300" />
                                                )}
                                                <span className={`text-sm ${feature.included ? 'text-slate-700' : 'text-slate-400'}`}>
                                                    {feature.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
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
                            Loved by learners worldwide
                        </h2>
                        <p className="text-slate-600 max-w-xl mx-auto">
                            See what our customers have to say about their experience.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: "Alex Thompson", role: "Frontend Developer", text: "The Pro plan was worth every penny. The certificates helped me land my dream job!", rating: 5 },
                            { name: "Maria Garcia", role: "UX Designer", text: "I've tried many platforms, but EduFlow's quality of content is unmatched.", rating: 5 },
                            { name: "James Wilson", role: "Product Manager", text: "The enterprise plan transformed how our team learns new skills.", rating: 5 },
                        ].map((testimonial, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card>
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(testimonial.rating)].map((_, j) => (
                                            <Star key={j} className="text-amber-400 fill-amber-400" size={18} />
                                        ))}
                                    </div>
                                    <p className="text-slate-600 mb-6">"{testimonial.text}"</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold">
                                            {testimonial.name[0]}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">{testimonial.name}</p>
                                            <p className="text-slate-500 text-xs">{testimonial.role}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                            Frequently Asked Questions
                        </h2>
                    </motion.div>

                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card>
                                    <h3 className="font-bold text-slate-900 mb-2">{faq.question}</h3>
                                    <p className="text-slate-600 text-sm">{faq.answer}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-indigo-900">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">


                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                            Ready to start learning?
                        </h2>
                        <p className="text-indigo-100 text-lg mb-8">
                            Join thousands of learners already using EduFlow to advance their careers.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 border-none">
                                Get Started for Free
                            </Button>
                            <Button size="lg" className="bg-transparent border-white text-white hover:bg-white/10 border-2">
                                Talk to Sales
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
};

export default PricingPage;

