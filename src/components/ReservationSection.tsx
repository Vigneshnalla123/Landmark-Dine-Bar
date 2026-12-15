import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone, Users } from 'lucide-react';
import type { ReservationEnquiry } from '../types.ts';

const TIME_SLOTS = [
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
];

export const ReservationSection: React.FC = () => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(todayStr);
  const [preferredTime, setPreferredTime] = useState('8:00 PM');
  const [guests, setGuests] = useState('4');
  const [specialRequests, setSpecialRequests] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<ReservationEnquiry | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!customerName.trim() || customerName.trim().length < 2) {
      setFormError('Please provide your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setFormError('Please provide a valid phone number so our team can confirm.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          date,
          preferredTime,
          guests: Number(guests),
          specialRequests: specialRequests.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Unable to submit enquiry right now.');
        return;
      }
      setSubmittedEnquiry(data.enquiry);
    } catch {
      setFormError('Network error while sending your enquiry. Please call +91 98207 17635.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Landmark Dine & Bar, I would like to enquire about a table reservation${
      customerName ? ` for ${customerName}` : ''
    } on ${date} at ${preferredTime} for ${guests} guests.${
      specialRequests ? ` Note: ${specialRequests}` : ''
    }`
  );
  const whatsappUrl = `https://wa.me/919820717635?text=${whatsappText}`;

  return (
    <section
      id="reservations"
      className="py-24 md:py-32 bg-[#101010] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Reservation Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#C6A66A] mb-3">
              Table Reservations
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#F5F0E7] text-balance">
              Request Your Table at Landmark
            </h2>
            <p className="mt-5 text-sm md:text-base leading-relaxed text-[#A5A5A5]">
              Submit your preferred date, seating time, and party size below. All table requests are forwarded directly to our host desk at Kohinoor Square and confirmed by our hospitality team via call or WhatsApp.
            </p>

            <div className="mt-8 p-6 bg-[#181716] border border-[#C6A66A]/20 space-y-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C6A66A]">
                Direct Reservation Desk
              </p>
              <p className="text-sm text-[#F5F0E7]/85">
                Prefer to speak with our host team directly for same-day tables or large celebration bookings?
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href="tel:+919820717635"
                  className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#C6A66A]/40 text-xs uppercase tracking-[0.14em] text-[#F5F0E7] hover:border-[#C6A66A] hover:text-[#C6A66A] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#C6A66A]" />
                  <span>+91 98207 17635</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#4A101C] border border-[#C6A66A]/35 text-xs uppercase tracking-[0.14em] text-[#F5F0E7] hover:border-[#C6A66A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A66A]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Table Enquiry Form or Pending Confirmation Receipt */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#181716] border border-white/10 p-6 md:p-10"
          >
            {submittedEnquiry ? (
              <div className="space-y-6">
                <div className="flex items-start gap-4 pb-6 border-b border-white/10">
                  <CheckCircle2 className="w-7 h-7 text-[#C6A66A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#C6A66A]">
                      Enquiry Received &middot; Pending Confirmation
                    </p>
                    <h3 className="mt-1 font-serif text-3xl text-[#F5F0E7]">
                      Thank You, {submittedEnquiry.customerName}
                    </h3>
                    <p className="mt-2 text-sm text-[#A5A5A5] leading-relaxed">
                      Your table enquiry has been sent to Landmark Dine &amp; Bar for review. Please note this is an enquiry request—our team will contact you shortly to confirm seating availability.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-2 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A5A5A5]">Reference</dt>
                    <dd className="mt-1 font-mono text-[#C6A66A] tabular-nums">
                      {submittedEnquiry.referenceCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A5A5A5]">Date</dt>
                    <dd className="mt-1 text-[#F5F0E7] tabular-nums">{submittedEnquiry.date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A5A5A5]">Preferred Time</dt>
                    <dd className="mt-1 text-[#F5F0E7] tabular-nums">
                      {submittedEnquiry.preferredTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A5A5A5]">Guests</dt>
                    <dd className="mt-1 text-[#F5F0E7] tabular-nums">
                      {submittedEnquiry.guests} Guests
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C6A66A] text-[#101010] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#d8bb83] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Follow Up on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedEnquiry(null);
                      setSpecialRequests('');
                    }}
                    className="min-h-[44px] px-5 py-3 border border-white/20 text-xs uppercase tracking-[0.14em] text-[#F5F0E7] hover:border-[#C6A66A] transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-serif text-2xl md:text-3xl text-[#F5F0E7]">
                    Table Enquiry Form
                  </h3>
                  <span className="text-xs text-[#A5A5A5]">
                    Confirmation sent by host team
                  </span>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#4A101C]/70 border border-[#C6A66A]/40 text-sm text-[#F5F0E7]"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-2.5 text-sm text-[#F5F0E7]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-2.5 text-sm text-[#F5F0E7] tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-email"
                    className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-2"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-2.5 text-sm text-[#F5F0E7]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-2"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#C6A66A]" />
                      <span>Date *</span>
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      min={todayStr}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-3.5 py-2.5 text-sm text-[#F5F0E7] tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-2"
                    >
                      <Clock className="w-3.5 h-3.5 text-[#C6A66A]" />
                      <span>Preferred Time *</span>
                    </label>
                    <select
                      id="res-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-3.5 py-2.5 text-sm text-[#F5F0E7] tabular-nums"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-2"
                    >
                      <Users className="w-3.5 h-3.5 text-[#C6A66A]" />
                      <span>Guests *</span>
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-3.5 py-2.5 text-sm text-[#F5F0E7] tabular-nums"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30].map((count) => (
                        <option key={count} value={String(count)}>
                          {count} {count === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-requests"
                    className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-2"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="res-requests"
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Celebration notes, preferred booth seating, dietary requests..."
                    className="w-full bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-3 text-sm text-[#F5F0E7]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[48px] px-8 py-3.5 bg-[#C6A66A] text-[#101010] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#d8bb83] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {submitting ? 'Sending Enquiry...' : 'Send Table Enquiry'}
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-white/20 text-xs uppercase tracking-[0.14em] text-[#F5F0E7] hover:border-[#C6A66A] hover:text-[#C6A66A] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A66A]" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
