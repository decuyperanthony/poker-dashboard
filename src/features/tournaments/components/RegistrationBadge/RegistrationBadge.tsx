import { assets } from '@/constants/assets';
import { REGISTRATION_LABELS, SECTION_LABELS } from '@/constants';

export const RegistrationBadge = () => (
  <div
    className="flex items-center gap-1 rounded-full bg-wina-success pl-0.5 pr-2 text-sm font-bold text-wina-success-dark animate-[pop-in_0.2s_cubic-bezier(0.34,1.56,0.64,1)_both]"
    role="status"
    aria-label={REGISTRATION_LABELS.registered}
  >
    <div className="flex size-3.5 items-center justify-center rounded-full bg-wina-success-dark">
      <img src={assets.tick} alt="" className="size-4" />
    </div>
    <span>{SECTION_LABELS.registered}</span>
  </div>
);
