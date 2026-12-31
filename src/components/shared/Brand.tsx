import { Wallet } from 'lucide-react';

export const Brand = () => {
  return (
    <div
      className='flex items-center gap-2.5 px-3 text-[#07513e]'
      aria-label='Loquillo Finances'
    >
      <span className='relative grid h-10 w-9 -rotate-8 place-items-center rounded-[11px_11px_13px_4px] bg-[#07513e] text-white'>
        <Wallet size={22} strokeWidth={1.8} aria-hidden='true' />
        <span
          className='absolute -right-1.75 -top-2.75 text-[17px] text-[#07513e]'
          aria-hidden='true'
        >
          ✦
        </span>
      </span>
      <span className='text-[25px] leading-none font-extrabold tracking-[-0.03em]'>
        loquillo
        <span className='mt-1.75 block text-[9px] font-bold tracking-normal'>
          FINANCES
        </span>
      </span>
    </div>
  );
}
