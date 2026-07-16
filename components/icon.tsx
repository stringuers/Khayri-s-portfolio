export function ArrowIcon({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" style={{ transform: mirrored ? "scaleX(-1)" : undefined }}>
      <path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" />
    </svg>
  );
}
