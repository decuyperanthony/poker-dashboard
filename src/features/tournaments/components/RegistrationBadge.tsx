import { motion } from 'framer-motion';

import { assets } from '@/constants/assets';
import { REGISTRATION_LABELS, SECTION_LABELS } from '@/constants';

const RegistrationBadge = () => (
  <motion.div
    className="flex items-center gap-1 text-2xs font-bold text-wina-success-dark"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    exit={{ scale: 0, opacity: 0 }}
    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
    role="status"
    aria-label={REGISTRATION_LABELS.registered}
  >
    <img src={assets.tick} alt="" className="size-3.5" />
    <span>{SECTION_LABELS.registered}</span>
  </motion.div>
);

export { RegistrationBadge };
