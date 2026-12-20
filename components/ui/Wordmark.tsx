import { site } from "@/lib/site";

export function Wordmark() {
  return (
    <span className="wordmark">
      <span>{site.brand}</span> <span>Studio</span>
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
