export function Mascot({ withShadow = false }: { withShadow?: boolean }) {
  return (
    <svg viewBox="0 0 112 114" aria-hidden="true" focusable="false">
      {withShadow && <ellipse cx="56" cy="105" rx="41" ry="5" fill="#e3eadc" />}
      <path
        d="M56 3c28 0 48 19 48 47v22c0 24-18 39-48 39S8 96 8 72V50C8 22 28 3 56 3Z"
        fill="#b4e67b"
      />
      <ellipse cx="35" cy="48" rx="10.5" ry="15" fill="#1d332b" />
      <ellipse cx="77" cy="48" rx="10.5" ry="15" fill="#1d332b" />
      <ellipse cx="38" cy="43" rx="3.3" ry="4" fill="white" />
      <ellipse cx="80" cy="43" rx="3.3" ry="4" fill="white" />
      <path
        d="M47 76c5 8 13 8 19 0"
        fill="none"
        stroke="#1d332b"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
