import React from 'react';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';

interface FloatingContactBarProps {
  onReserveClick: () => void;
}

export const FloatingContactBar: React.FC<FloatingContactBarProps> = ({
  onReserveClick,
}) => {
  return (
    <>
      {/* Desktop Floating Contact Shortcut */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-30 items-center gap-2.5">
        <a
          href="tel:+919820717635"
          aria-label="Call Landmark Dine & Bar"
          className="h-12 px-4 bg-[#181716]/95 backdrop-blur-md border border-[#C6A66A]/35 hover:border-[#C6A66A] text-[#F5F0E7] inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] shadow-lg transition-colors"
        >
          <Phone className="w-4 h-4 text-[#C6A66A]" />
          <span className="tabular-nums">+91 98207 17635</span>
        </a>
        <a
          href="https://wa.me/919820717635"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Landmark Dine & Bar"
          className="w-12 h-12 bg-[#4A101C] border border-[#C6A66A]/50 hover:border-[#C6A66A] text-[#F5F0E7] inline-flex items-center justify-center shadow-lg transition-colors"
        >
          <MessageCircle className="w-5 h-5 text-[#C6A66A]" />
        </a>
      </div>

      {/* Mobile Compact Sticky Bar (< 15% of viewport height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-[#101010]/96 backdrop-blur-md border-t border-[#C6A66A]/25 grid grid-cols-3 divide-x divide-white/10">
        <a
          href="tel:+919820717635"
          className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#F5F0E7]"
        >
          <Phone className="w-4 h-4 text-[#C6A66A]" />
          <span>Call</span>
        </a>
        <a
          href="https://wa.me/919820717635"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#F5F0E7]"
        >
          <MessageCircle className="w-4 h-4 text-[#C6A66A]" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onReserveClick}
          className="flex items-center justify-center gap-1.5 bg-[#C6A66A] text-[#101010] text-[11px] font-semibold uppercase tracking-[0.12em]"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>Reserve</span>
        </button>
      </div>
    </>
  );
};
