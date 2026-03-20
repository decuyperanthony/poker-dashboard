import { motion } from 'framer-motion';

import { assets } from '@/constants/assets';
import { useT } from '@/i18n';

export const RegistrationBadge = () => {
  const t = useT();

  return (
    <motion.div
      className="flex items-center gap-1 rounded-full bg-brand-success pl-0.5 pr-2 text-sm font-bold text-brand-success-dark"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      role="status"
      aria-label={t.registrationLabels.registered}
    >
      <div className="flex size-3.5 items-center justify-center rounded-full bg-brand-success-dark">
        <img src={assets.tick} alt="" className="size-4" />
      </div>
      <span>{t.sectionLabels.registered}</span>
    </motion.div>
  );
};
