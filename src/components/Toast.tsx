import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-xl border border-sky-400/30 bg-[#0F294A] px-4 py-3 text-sm font-medium text-white shadow-xl shadow-slate-900/20"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
