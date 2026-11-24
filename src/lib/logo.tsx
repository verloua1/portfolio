export function LogoMark({ size, rounded }: { size: number; rounded: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {rounded ? (
        <rect x="0.5" y="0.5" width="31" height="31" rx="7" fill="#0a0a0b" stroke="#2a2a2e" />
      ) : (
        <rect width="32" height="32" fill="#0a0a0b" />
      )}
      <path d="M6 8h3.2v12.8h4.6V24H6z" fill="#f2f1ee" />
      <path d="M15 8h3.2l2.3 9.5L22.8 8H26l-4 16h-3z" fill="#2f80ff" />
    </svg>
  );
}
