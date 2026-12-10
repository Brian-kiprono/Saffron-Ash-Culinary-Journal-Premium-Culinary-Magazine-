import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="border border-[#e2ded4] bg-[#f1efe9]/60 px-6 py-14 text-center">
      <h3 className="font-editorial text-2xl font-semibold text-[#161614]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5c5850]">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 border border-[#161614] bg-[#161614] px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#faf9f6] transition-colors hover:bg-[#14532d] hover:border-[#14532d]"
        >
          {actionLabel}
        </button>
      )}
      {actionLabel && actionTo && !onAction && (
        <Link
          to={actionTo}
          className="mt-6 inline-block border border-[#161614] bg-[#161614] px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#faf9f6] transition-colors hover:bg-[#14532d] hover:border-[#14532d]"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
