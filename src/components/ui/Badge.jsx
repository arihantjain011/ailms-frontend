import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

const Badge = ({ children, variant = 'primary', className }) => {
    const variants = {
        primary: 'bg-primary-50 text-primary-700',
        secondary: 'bg-slate-100 text-slate-700',
        success: 'bg-emerald-50 text-emerald-700',
        warning: 'bg-amber-50 text-amber-700',
        danger: 'bg-red-50 text-red-700',
    };

    return (
        <span className={cn(
            'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
            variants[variant],
            className
        )}>
            {children}
        </span>
    );
};

export default Badge;

