import { site } from "@/lib/site";

export function Wordmark() {
  return (
    <span className="wordmark">
      <svg viewBox="0 0 48 46" width="40" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
        <path d="M2 13 13 3h22l11 10-22 30zM2 13h44M13 3l11 40L35 3M16 13l8-10 8 10" strokeLinejoin="round" />
      </svg>
      <span>{site.brand}</span>
    </span>
  );
}

export function Glint() {
  return (
    <svg viewBox="0 0 24 24" width="20" fill="currentColor" aria-hidden>
      <path d="M12 0c.9 9.6 2.4 11.1 12 12-9.6.9-11.1 2.4-12 12C11.1 14.4 9.6 12.9 0 12 9.6 11.1 11.1 9.6 12 0Z" />
    </svg>
  );
}
