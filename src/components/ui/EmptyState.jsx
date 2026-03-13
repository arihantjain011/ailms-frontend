import { motion } from 'framer-motion';
import { Search, BookOpen, Award, Heart, FileText, Inbox } from 'lucide-react';
import Button from './Button';

const icons = {
  search: Search,
  courses: BookOpen,
  certificate: Award,
  wishlist: Heart,
  notes: FileText,
  empty: Inbox,
};

const EmptyState = ({
  icon = 'empty',
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) => {
  const Icon = icons[icon] || icons.empty;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col items-center justify-center text-center py-16 px-8 ${className}`}
    >
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
        <Icon size={40} className="text-slate-400" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 max-w-sm mb-8">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction}>{actionLabel}</Button>
      )}
    </motion.div>
  );
};

export default EmptyState;

