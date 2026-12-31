import { Check } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className='!max-w-none !justify-between !px-5 sm:!px-10 lg:!px-16'>
      <span>Loquillo Finances</span>
      <span className='flex items-center gap-1'>
        <Check size={11} aria-hidden='true' /> Todo en orden, un movimiento a
        la vez.
      </span>
    </footer>
  );
}