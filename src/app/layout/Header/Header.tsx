export const Header = () => {
  return (
    <header className="flex h-9 border-b-2 border-border shrink-0 items-center justify-center gap-1.5 bg-background">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-5 text-brand-accent"
        aria-hidden="true"
      >
        <path d="M12 2C8 7 3 9.5 3 13.5a4.5 4.5 0 0 0 4 4.47A6 6 0 0 1 5 21h2a4 4 0 0 0 3-1.38v3.13h4v-3.13A4 4 0 0 0 17 21h2a6 6 0 0 1-2-3.03 4.5 4.5 0 0 0 4-4.47C21 9.5 16 7 12 2Z" />
      </svg>
      <span className="text-base font-bold tracking-tight text-foreground">
        PokerDash
      </span>
    </header>
  );
};
