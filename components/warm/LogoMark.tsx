export default function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <span
      className="inline-grid place-items-center rounded-full"
      style={{ width: size, height: size, background: "var(--accent-soft)" }}
      aria-hidden="true"
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="7" width="18" height="13" rx="3" stroke="#C2554D" strokeWidth="2.2" />
        <path d="M8.5 7l1.4-2.5h4.2L15.5 7" stroke="#C2554D" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M12 17.2s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.8-3 3.6-3 3.6Z" fill="#C2554D" />
      </svg>
    </span>
  );
}
