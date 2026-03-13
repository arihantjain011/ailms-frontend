import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle, Lock } from 'lucide-react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-[450px] text-center"
        >
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-emerald-600" />
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-4">Check Your Email</h1>
          <p className="text-slate-500 mb-8">
            We've sent a password reset link to <span className="font-semibold text-slate-700">{email}</span>
          </p>
          <p className="text-sm text-slate-400 mb-8">
            Didn't receive the email? Check your spam filter, or{' '}
            <button 
              onClick={() => setIsSubmitted(false)} 
              className="text-primary-600 font-semibold hover:underline"
            >
              try another email address
            </button>
          </p>
          <Link to="/login">
            <Button variant="secondary" className="gap-2">
              <ArrowLeft size={18} /> Back to Login
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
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
              <Lock size={28} />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-slate-900">EduFlow</span>
          </Link>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Forgot Password?</h1>
          <p className="text-slate-500 font-medium">No worries, we'll send you reset instructions.</p>
        </div>

        <Card className="shadow-xl shadow-slate-200/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email Address"
              placeholder="name@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              icon={<Mail className="text-slate-400" size={18} />}
            />

            <Button 
              type="submit" 
              className="w-full h-12 text-lg" 
              isLoading={isLoading}
            >
              Reset Password
            </Button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/login" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors">
              <ArrowLeft size={16} /> Back to login
            </Link>
          </div>
        </Card>

        <p className="mt-8 text-center text-sm text-slate-400">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary-600 font-bold hover:text-primary-700">
            Create one for free
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;

