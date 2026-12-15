import { Brand } from '@/components/shared';

export const PublicHeader = () => {
  return (
    <header className='border-b border-[#e1e8e2] bg-white'>
      <div className='mx-auto flex h-19.25 max-w-360 items-center justify-between px-5 sm:px-10 lg:px-16'>
        <Brand />
        <span className='hidden text-xs text-[#718078] sm:block'>
          Un espacio para tus finanzas
        </span>
      </div>
    </header>
  );
};
