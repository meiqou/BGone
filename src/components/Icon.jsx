export default function Icon({ d, className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
export const BOLT = "M13 2L3 14h9l-1 8 10-12h-9l1-8z";
export const UPLOAD = "M12 16V4m0 0l-4 4m4-4l4 4M4 20h16";
export const DOWNLOAD = "M12 4v12m0 0l-4-4m4 4l4-4M4 20h16";
