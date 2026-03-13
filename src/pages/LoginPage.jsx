import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, GraduationCap, Github, Chrome, Eye, EyeOff } from 'lucide-react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../contexts/AuthContext';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError('Invalid email or password');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-100 rounded-full blur-[100px] opacity-40"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-[100px] opacity-40"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-[450px]"
            >
                <div className="text-center mb-10">
                    <Link to="/" className="inline-flex items-center gap-2 mb-6">
                        <div className="bg-primary-600 p-2 rounded-xl text-white shadow-lg shadow-primary-200">
                            <GraduationCap size={28} />
                        </div>
                        <span className="font-display font-bold text-2xl tracking-tight text-slate-900">EduFlow</span>
                    </Link>
                    <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Welcome Back!</h1>
                    <p className="text-slate-500 font-medium">Continue your learning journey today.</p>
                </div>

                <Card className="shadow-xl shadow-slate-200/50 border-white/50 bg-white/80 backdrop-blur-xl">
                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
                                {error}
                            </div>
                        )}
                        <Input
                            label="Email Address"
                            placeholder="name@example.com"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            icon={<Mail className="text-slate-400" size={18} />}
                        />
                        <div className="space-y-1.5">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-sm font-medium text-slate-700">Password</label>
                                <Link to="/forgot-password" size="sm" className="text-sm text-primary-600 font-semibold hover:text-primary-700">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <Input
                                    placeholder="••••••••"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <Button type="submit" className="w-full h-12 text-lg shadow-lg shadow-primary-200" isLoading={isLoading}>
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-8 relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-slate-200"></span>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white/0 px-2 text-slate-400 font-bold tracking-widest backdrop-blur-sm">Or continue with</span>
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
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-primary-600 font-bold hover:text-primary-700 transition-colors">
                        Create an account for free
                    </Link>
                </p>
            </motion.div>
        </div>
    );
};

export default LoginPage;

