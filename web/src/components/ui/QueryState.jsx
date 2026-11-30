export function Spinner({ className = '' }) {
  return (
    <div className={`flex justify-center py-16 ${className}`}>
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-brand-orange" />
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong. Please try again.' }) {
  return <div className="py-16 text-center text-sm text-red-600">{message}</div>;
}

export function EmptyState({ message = 'Nothing to show yet.' }) {
  return <div className="py-16 text-center text-sm text-slate-500">{message}</div>;
}
