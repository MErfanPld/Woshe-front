const ICONS: Record<string, string> = {
  user: '<path d="M12 12.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2Z"/><path d="M4.8 20c.5-3.4 3.4-5.4 7.2-5.4s6.7 2 7.2 5.4"/>',
  bag: '<path d="M5.6 8h12.8l-1 12H6.6L5.6 8Z"/><path d="M9.2 8V6.4a2.8 2.8 0 0 1 5.6 0V8"/>',
  menu: '<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.4 4.4"/>',
  phone: '<path d="M7.4 3.8 9.8 8l-1.9 1.7a13.4 13.4 0 0 0 6.4 6.4l1.7-1.9 4.2 2.4-1.3 3a1.6 1.6 0 0 1-1.6 1A17.9 17.9 0 0 1 3.4 6.7a1.6 1.6 0 0 1 1-1.6l3-1.3Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};

export default function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }} />
  );
}
