import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

const Card = ({ className, children, glass = false, noPadding = false, ...props }) => {
    return (
        <div
            className={cn(
                'rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden',
                glass && 'glass',
                !noPadding && 'p-6',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;

