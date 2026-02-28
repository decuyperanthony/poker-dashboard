import { motion } from 'framer-motion';

type ChipsAnimationProps = {
  onComplete: () => void;
};

const CHIPS = [
  { color: 'var(--color-wina-accent)', delay: 0, x: '-60%' },
  { color: 'var(--color-wina-success)', delay: 0.08, x: '0%' },
  { color: 'var(--color-wina-banner)', delay: 0.16, x: '60%' },
] as const;

const ChipSvg = ({ color }: { color: string }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="10" fill={color} />
    <circle
      cx="12"
      cy="12"
      r="7"
      fill="none"
      stroke="white"
      strokeWidth="1.5"
      strokeDasharray="3 3"
    />
    <circle cx="12" cy="12" r="4" fill="white" fillOpacity="0.3" />
  </svg>
);

const ChipsAnimation = ({ onComplete }: ChipsAnimationProps) => (
  <div
    className="pointer-events-none absolute inset-0 flex items-center justify-center"
    aria-hidden="true"
  >
    {CHIPS.map((chip, index) => (
      <motion.div
        key={chip.color}
        className="absolute"
        style={{ x: chip.x, translateX: '-50%' }}
        initial={{ y: -30, scale: 0, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ opacity: 0, scale: 0.5 }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 15,
          delay: chip.delay,
        }}
        onAnimationComplete={
          index === CHIPS.length - 1 ? onComplete : undefined
        }
      >
        <ChipSvg color={chip.color} />
      </motion.div>
    ))}
  </div>
);

export { ChipsAnimation };
