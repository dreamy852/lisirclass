export function WhatsAppIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.3.5-.3.7 0l.7 1.2c.1.2.1.5-.1.7l-.5.5c.5.9 1.3 1.7 2.2 2.2l.5-.5c.2-.2.5-.2.7-.1l1.2.7c.3.2.3.5 0 .7l-.6.6c-.4.4-1 .5-1.6.3a7.9 7.9 0 0 1-4.5-4.5c-.2-.6-.1-1.2.3-1.6l1-1z" strokeWidth="1.4" />
    </svg>
  );
}

export function WeChatIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9.2 4.5C5.2 4.5 2 7.2 2 10.6c0 1.9 1 3.6 2.6 4.7l-.7 2.2 2.5-1.3c.9.3 1.8.4 2.8.4.4 0 .8 0 1.2-.1" />
      <path d="M16.2 9.5c-3.2 0-5.8 2.2-5.8 4.9s2.6 4.9 5.8 4.9c.7 0 1.5-.1 2.1-.3l2 1-.5-1.8c1.3-.9 2.2-2.3 2.2-3.8 0-2.7-2.6-4.9-5.8-4.9z" />
      <circle cx="7" cy="9.6" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="10.8" cy="9.6" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="14.4" cy="14" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="18" cy="14" r="0.55" fill="currentColor" stroke="none" />
    </svg>
  );
}
