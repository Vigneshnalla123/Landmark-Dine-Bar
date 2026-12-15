import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, MessageCircle, Navigation, Phone, Send } from 'lucide-react';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const DIRECTIONS_FALLBACK_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Kohinoor+Square,+N.+C.+Kelkar+Marg,+Dadar+West,+Mumbai+400028';

interface ResolvedPlace {
  location: { lat: number; lng: number };
  displayName: string;
  formattedAddress: string;
  googleMapsURI?: string;
}

const LandmarkVenueMap: React.FC = () => {
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [placeData, setPlaceData] = useState<ResolvedPlace | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lastFetchedRef = useRef(false);

  useEffect(() => {
    if (!placesLib || lastFetchedRef.current) return;
    lastFetchedRef.current = true;
    let cancelled = false;

    const resolveVenue = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: 'Kohinoor Square, N. C. Kelkar Marg, Dadar West, Mumbai 400028',
          fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
          maxResultCount: 1,
        });

        if (cancelled) return;

        const first = places?.[0];
        if (first?.location) {
          setPlaceData({
            location: {
              lat: first.location.lat(),
              lng: first.location.lng(),
            },
            displayName: 'Landmark Dine & Bar · Kohinoor Square',
            formattedAddress:
              first.formattedAddress ||
              '2nd Floor, Kohinoor Square, N. C. Kelkar Marg, Dadar West, Mumbai 400028',
            googleMapsURI: first.googleMapsURI || DIRECTIONS_FALLBACK_URL,
          });
        } else {
          setLookupError('Location coordinates unavailable.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Interactive map preview unavailable. Use Google Maps directions below.');
      }
    };

    void resolveVenue();
    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const handleCloseInfo = useCallback(() => setInfoOpen(false), []);

  if (lookupError) {
    return (
      <div className="h-[380px] md:h-[430px] w-full bg-[#181716] border border-[#C6A66A]/25 flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-[#C6A66A] mb-3" />
        <p className="font-serif text-2xl text-[#F5F0E7]">
          Kohinoor Square, Dadar West
        </p>
        <p className="mt-2 text-sm text-[#A5A5A5] max-w-sm">
          2nd Floor, Kohinoor Square, N. C. Kelkar Marg, Dadar West, Mumbai, Maharashtra 400028
        </p>
        <a
          href={DIRECTIONS_FALLBACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-[#C6A66A] text-[#101010] text-xs font-semibold uppercase tracking-[0.14em]"
        >
          <Navigation className="w-4 h-4" />
          <span>Open Google Maps Directions</span>
        </a>
      </div>
    );
  }

  if (!placeData) {
    return (
      <div className="h-[380px] md:h-[430px] w-full bg-[#181716] border border-white/10 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-8 h-8 border-2 border-[#C6A66A]/30 border-t-[#C6A66A] rounded-full animate-spin mb-4" />
        <p className="text-xs uppercase tracking-[0.16em] text-[#A5A5A5]">
          Loading Kohinoor Square Map...
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[380px] md:h-[430px] w-full border border-[#C6A66A]/25 overflow-hidden bg-[#181716]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={placeData.location}
        defaultZoom={16}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={placeData.location}
          title="Landmark Dine & Bar, Kohinoor Square"
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#4A101C"
            borderColor="#C6A66A"
            glyphColor="#F5F0E7"
            scale={1.2}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} maxWidth={260} onCloseClick={handleCloseInfo}>
            <div className="text-[#101010] p-1">
              <p className="font-semibold text-sm">Landmark Dine &amp; Bar</p>
              <p className="text-xs text-neutral-700 mt-1">
                2nd Floor, Kohinoor Square, N. C. Kelkar Marg, Dadar West, Mumbai 400028
              </p>
              <a
                href={placeData.googleMapsURI || DIRECTIONS_FALLBACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#4A101C] underline mt-2"
              >
                <span>Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export const ContactLocationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General & Group Dining Enquiry');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSuccess, setContactSuccess] = useState<string | null>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError(null);
    setContactSuccess(null);

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setContactError('Please fill in your name, phone number, and message.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          subject,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setContactError(data.error || 'Could not send message.');
        return;
      }
      setContactSuccess(data.message);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setContactError('Network error. Please call +91 98207 17635 directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#141312] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="pb-12 border-b border-[#C6A66A]/20">
          <p className="text-xs tracking-[0.2em] uppercase text-[#C6A66A] mb-3">
            Location &amp; Contact
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#F5F0E7] text-balance">
            Visit Us at Kohinoor Square, Dadar West
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Address & Map Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#181716] border border-white/10 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-2xl text-[#F5F0E7]">
                  Landmark Dine &amp; Bar
                </h3>
                <address className="not-italic mt-2 text-sm text-[#A5A5A5] leading-relaxed">
                  2nd Floor, Kohinoor Square,<br />
                  N. C. Kelkar Marg, Dadar West,<br />
                  Mumbai, Maharashtra 400028
                </address>
                <p className="mt-3 text-sm text-[#F5F0E7] tabular-nums">
                  Phone:{' '}
                  <a
                    href="tel:+919820717635"
                    className="text-[#C6A66A] hover:underline"
                  >
                    +91 98207 17635
                  </a>
                </p>
              </div>

              <div className="flex flex-col gap-3 shrink-0">
                <a
                  href={DIRECTIONS_FALLBACK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C6A66A] text-[#101010] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#d8bb83] transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="tel:+919820717635"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-white/20 text-xs uppercase tracking-[0.12em] text-[#F5F0E7] hover:border-[#C6A66A] hover:text-[#C6A66A] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C6A66A]" />
                    <span>Call</span>
                  </a>
                  <a
                    href="https://wa.me/919820717635"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-white/20 text-xs uppercase tracking-[0.12em] text-[#F5F0E7] hover:border-[#C6A66A] hover:text-[#C6A66A] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#C6A66A]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {MAPS_API_KEY ? (
              <APIProvider
                apiKey={MAPS_API_KEY}
                libraries={['places', 'marker']}
                language="en"
                region="IN"
              >
                <LandmarkVenueMap />
              </APIProvider>
            ) : (
              <div className="h-[380px] md:h-[430px] w-full bg-[#181716] border border-[#C6A66A]/25 flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="w-8 h-8 text-[#C6A66A] mb-3" />
                <p className="font-serif text-2xl text-[#F5F0E7]">
                  Kohinoor Square, Dadar West
                </p>
                <p className="mt-2 text-sm text-[#A5A5A5] max-w-sm">
                  2nd Floor, Kohinoor Square, N. C. Kelkar Marg, Dadar West, Mumbai 400028
                </p>
                <a
                  href={DIRECTIONS_FALLBACK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-[#C6A66A] text-[#101010] text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            )}
          </div>

          {/* Direct Contact Enquiry Form */}
          <div className="lg:col-span-5 bg-[#181716] border border-white/10 p-6 md:p-8">
            <h3 className="font-serif text-2xl md:text-3xl text-[#F5F0E7]">
              Send an Enquiry
            </h3>
            <p className="mt-2 text-sm text-[#A5A5A5]">
              Reach out for group celebrations, catering enquiries, or feedback.
            </p>

            <form onSubmit={handleContactSubmit} className="mt-6 space-y-4" noValidate>
              {contactError && (
                <div
                  role="alert"
                  className="p-3 bg-[#4A101C]/70 border border-[#C6A66A]/40 text-xs text-[#F5F0E7]"
                >
                  {contactError}
                </div>
              )}
              {contactSuccess && (
                <div
                  role="status"
                  className="p-3.5 bg-[#101010] border border-[#C6A66A]/50 text-xs text-[#C6A66A]"
                >
                  {contactSuccess}
                </div>
              )}

              <div>
                <label
                  htmlFor="cnt-name"
                  className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="cnt-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-2.5 text-sm text-[#F5F0E7]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cnt-phone"
                    className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-1.5"
                  >
                    Phone *
                  </label>
                  <input
                    id="cnt-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-2.5 text-sm text-[#F5F0E7] tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cnt-email"
                    className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-1.5"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="cnt-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-2.5 text-sm text-[#F5F0E7]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cnt-subject"
                  className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="cnt-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full min-h-[44px] bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-2.5 text-sm text-[#F5F0E7]"
                >
                  <option value="General & Group Dining Enquiry">General &amp; Group Dining Enquiry</option>
                  <option value="Special Occasion / Celebration">Special Occasion / Celebration</option>
                  <option value="Menu & Dietary Question">Menu &amp; Dietary Question</option>
                  <option value="Guest Feedback">Guest Feedback</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="cnt-msg"
                  className="block text-xs uppercase tracking-[0.14em] text-[#A5A5A5] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="cnt-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your enquiry details..."
                  className="w-full bg-[#101010] border border-white/15 focus:border-[#C6A66A] focus:outline-none px-4 py-3 text-sm text-[#F5F0E7]"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#4A101C] border border-[#C6A66A]/45 hover:border-[#C6A66A] text-[#F5F0E7] text-xs font-medium uppercase tracking-[0.16em] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#C6A66A]" />
                <span>{sending ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
