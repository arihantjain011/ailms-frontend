import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, GraduationCap, Github, Chrome, User, Eye, EyeOff, AlertCircle, Check } from 'lucide-react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/ui/Toast';

const SignupPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const navigate = useNavigate();
    const { signup } = useAuth();
    const { addToast } = useToast();

    const passwordRequirements = [
        { label: 'At least 6 characters', met: formData.password.length >= 6 },
        { label: 'Contains a number', met: /\d/.test(formData.password) },
        { label: 'Contains uppercase letter', met: /[A-Z]/.test(formData.password) },
    ];

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!agreedToTerms) {
            newErrors.terms = 'You must agree to the terms and conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);
        try {
            await signup(formData.name, formData.email, formData.password);
            addToast('Welcome to EduFlow! Your account has been created.', 'success');
            navigate('/dashboard');
        } catch (error) {
            addToast(error.message || 'Something went wrong. Please try again.', 'error');
            setErrors({ form: error.message });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-100 rounded-full blur-[120px] opacity-40"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-100 rounded-full blur-[120px] opacity-40"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-[480px]"
            >
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center gap-2 mb-4">
                        <div className="bg-primary-600 p-1.5 rounded-lg text-white">
                            <GraduationCap size={24} />
                        </div>
                        <span className="font-display font-bold text-xl tracking-tight text-slate-900">EduFlow</span>
                    </Link>
                    <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Create your account</h1>
                    <p className="text-slate-500 font-medium">Start your free 14-day trial today.</p>
                </div>

                <Card className="shadow-2xl shadow-indigo-100 border-white bg-white/90 backdrop-blur-xl">
                    <form onSubmit={handleSignup} className="space-y-5">
                        <div>
                            <Input
                                label="Full Name"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => {
                                    setFormData({ ...formData, name: e.target.value });
                                    if (errors.name) setErrors({ ...errors, name: '' });
                                }}
                                error={errors.name}
                                required
                                icon={<User className="text-slate-400" size={18} />}
                            />
                        </div>

                        <div>
                            <Input
                                label="Email Address"
                                placeholder="name@example.com"
                                type="email"
                                value={formData.email}
                                onChange={(e) => {
                                    setFormData({ ...formData, email: e.target.value });
                                    if (errors.email) setErrors({ ...errors, email: '' });
                                }}
                                error={errors.email}
                                required
                                icon={<Mail className="text-slate-400" size={18} />}
                            />
                        </div>

                        <div className="space-y-2">
                            <Input
                                label="Password"
                                placeholder="Create a strong password"
                                type={showPassword ? "text" : "password"}
                                value={formData.password}
                                onChange={(e) => {
                                    setFormData({ ...formData, password: e.target.value });
                                    if (errors.password) setErrors({ ...errors, password: '' });
                                }}
                                error={errors.password}
                                required
                                icon={<Lock className="text-slate-400" size={18} />}
                            />

                            {/* Password Strength Indicator */}
                            {formData.password && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="space-y-2 pt-2"
                                >
                                    <div className="flex gap-1">
                                        {passwordRequirements.map((req, i) => (
                                            <div
                                                key={i}
                                                className={`h-1 flex-1 rounded-full transition-colors ${req.met ? 'bg-emerald-500' : 'bg-slate-200'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        {passwordRequirements.map((req, i) => (
                                            <div
                                                key={i}
                                                className={`flex items-center gap-1 text-xs ${req.met ? 'text-emerald-600' : 'text-slate-400'
                                                    }`}
                                            >
                                                <Check size={12} className={req.met ? 'opacity-100' : 'opacity-0'} />
                                                {req.label}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        <div className="flex items-start gap-2 ml-1">
                            <input
                                type="checkbox"
                                className="mt-1 rounded border-slate-300 text-primary-600 focus:ring-primary-600 bg-white"
                                id="terms"
                                checked={agreedToTerms}
                                onChange={(e) => {
                                    setAgreedToTerms(e.target.checked);
                                    if (errors.terms) setErrors({ ...errors, terms: '' });
                                }}
                            />
                            <label htmlFor="terms" className="text-sm text-slate-500 leading-tight">
                                I agree to the <Link className="text-primary-600 font-semibold underline underline-offset-4" to="/">Terms of Service</Link> and <Link className="text-primary-600 font-semibold underline underline-offset-4" to="/">Privacy Policy</Link>.
                            </label>
                        </div>

                        {errors.terms && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"
                            >
                                <AlertCircle size={18} />
                                {errors.terms}
                            </motion.div>
                        )}

                        {errors.form && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"
                            >
                                <AlertCircle size={18} />
                                {errors.form}
                            </motion.div>
                        )}

                        <Button type="submit" className="w-full h-12 text-lg" isLoading={isLoading}>
                            Get Started Free
                        </Button>
                    </form>

                    <div className="mt-8 relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-slate-100"></span>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-4 text-slate-400 font-bold tracking-[0.2em]">OR SIGN UP WITH</span>
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <Button variant="secondary" className="gap-2 h-11 border-slate-200">
                            <Chrome size={18} /> Google
                        </Button>
                        <Button variant="secondary" className="gap-2 h-11 border-slate-200">
                            <Github size={18} /> Github
                        </Button>
                    </div>
                </Card>

                <p className="mt-8 text-center text-sm font-medium text-slate-500">
                    Already have an account?{' '}
                    <Link to="/login" className="text-primary-600 font-bold hover:text-primary-700">
                        Sign in
                    </Link>
                </p>
            </motion.div>
        </div>
    );
};

export default SignupPage;

