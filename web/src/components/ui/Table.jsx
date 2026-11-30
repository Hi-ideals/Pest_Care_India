import { cn } from '../../lib/cn.js';

export function Table({ className, ...props }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn('w-full border-collapse text-left text-sm', className)} {...props} />
    </div>
  );
}

export function Thead({ className, ...props }) {
  return <thead className={cn('border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500', className)} {...props} />;
}

export function Tbody({ className, ...props }) {
  return <tbody className={cn('divide-y divide-slate-100', className)} {...props} />;
}

export function Tr({ className, ...props }) {
  return <tr className={cn('hover:bg-slate-50', className)} {...props} />;
}

export function Th({ className, ...props }) {
  return <th className={cn('whitespace-nowrap px-4 py-3 font-semibold', className)} {...props} />;
}

export function Td({ className, ...props }) {
  return <td className={cn('whitespace-nowrap px-4 py-3 text-slate-700', className)} {...props} />;
}
