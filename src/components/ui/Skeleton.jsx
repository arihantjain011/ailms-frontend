import { motion } from 'framer-motion';
import { clsx } from 'clsx';

const Skeleton = ({ className, variant = 'text', ...props }) => {
  const variants = {
    text: 'h-4 w-full rounded',
    title: 'h-6 w-3/4 rounded',
    avatar: 'h-12 w-12 rounded-full',
    thumbnail: 'aspect-video w-full rounded-xl',
    card: 'h-48 w-full rounded-xl',
    button: 'h-10 w-24 rounded-full',
    input: 'h-11 w-full rounded-xl',
  };

  return (
    <motion.div
      initial={{ opacity: 0.5 }}
      animate={{ opacity: 0.5 }}
      transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
      className={clsx('bg-slate-200', variants[variant], className)}
      {...props}
    />
  );
};

export const SkeletonCard = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
    <Skeleton variant="thumbnail" />
    <Skeleton variant="title" />
    <Skeleton className="w-1/2" />
    <div className="flex justify-between">
      <Skeleton className="w-20" />
      <Skeleton className="w-16" />
    </div>
  </div>
);

export const SkeletonCourseCard = () => (
  <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
    <Skeleton variant="thumbnail" className="aspect-[16/10]" />
    <div className="p-5 space-y-3">
      <Skeleton variant="text" className="w-1/3" />
      <Skeleton variant="title" />
      <Skeleton variant="text" className="w-2/3" />
      <div className="pt-4 border-t border-slate-100 flex justify-between">
        <Skeleton className="w-16" />
        <Skeleton className="w-20" />
      </div>
    </div>
  </div>
);

export const SkeletonDashboardStats = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 flex items-center gap-4">
        <Skeleton variant="avatar" className="h-14 w-14" />
        <div className="space-y-2 flex-1">
          <Skeleton variant="text" className="w-1/2" />
          <Skeleton variant="text" className="w-1/3" />
        </div>
      </div>
    ))}
  </div>
);

export const SkeletonCourseList = () => (
  <div className="space-y-4">
    {[1, 2, 3].map((i) => (
      <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4 flex gap-6">
        <Skeleton variant="thumbnail" className="w-48 h-32" />
        <div className="flex-1 space-y-3">
          <Skeleton variant="title" />
          <Skeleton variant="text" className="w-2/3" />
          <Skeleton variant="text" className="w-1/3" />
        </div>
      </div>
    ))}
  </div>
);

export default Skeleton;

