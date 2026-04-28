export function TopNodLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`topnod-logo-text text-2xl ${className}`} aria-label="TopNod">
      Top<span style={{ fontStyle: 'italic' }}>N</span>od
    </span>
  );
}
