"use client";

import { useStore } from "./Providers";
import { WhatsAppIcon } from "./Icons";

/** WhatsApp link using the number saved in admin settings, with a pre-filled message. */
export default function WaLink({
  message, className = "btn btn-wa", children, icon = true, label,
}: { message: string; className?: string; children?: React.ReactNode; icon?: boolean; label?: string }) {
  const { wa } = useStore();
  return (
    <a href={wa(message)} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {icon && <WhatsAppIcon size={18} />} {children}
    </a>
  );
}
