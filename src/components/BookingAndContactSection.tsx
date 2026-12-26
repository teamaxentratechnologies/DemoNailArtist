import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SERVICES, STUDIO_CONFIG } from '../config/studio';
import { MagneticButton } from './MagneticButton';

interface BookingAndContactSectionProps {
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  serviceId: string;
  date: string;
  time: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  serviceId?: string;
  date?: string;
  time?: string;
}

const TIME_SLOTS = [
  '10:30 AM',
  '12:00 PM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
  '6:00 PM',
];

function getTomorrowIso(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

export function BookingAndContactSection({
  selectedServiceId,
  onServiceChange,
}: BookingAndContactSectionProps) {
  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    serviceId: selectedServiceId || SERVICES[0].id,
    date: getTomorrowIso(),
    time: TIME_SLOTS[1],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsappHandoff, setWhatsappHandoff] = useState<{
    url: string;
    messageText: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedServiceId) {
      setForm((prev) => ({ ...prev, serviceId: selectedServiceId }));
    }
  }, [selectedServiceId]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.serviceId) {
      nextErrors.serviceId = 'Please choose a treatment.';
    }
    if (!form.date) {
      nextErrors.date = 'Please pick a preferred date.';
    }
    if (!form.time) {
      nextErrors.time = 'Please choose a preferred time window.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const serviceObj =
      SERVICES.find((s) => s.id === form.serviceId) ?? SERVICES[0];

    const lines = [
      `Hello ${STUDIO_CONFIG.brandName},`,
      `I would like to request an appointment (via the studio website):`,
      ``,
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${serviceObj.title} (from ${serviceObj.price} · ${serviceObj.duration})`,
      `Preferred Date: ${form.date}`,
      `Preferred Time: ${form.time}`,
      form.message.trim() ? `Notes: ${form.message.trim()}` : null,
      ``,
      `Please let me know if this slot is available. Thank you!`,
    ].filter((line): line is string => line !== null);

    const messageText = lines.join('\n');
    const url = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      messageText,
    )}`;

    setWhatsappHandoff({ url, messageText });
    setCopied(false);

    // Trigger WhatsApp redirect via anchor element (works cleanly without popup crashes)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!whatsappHandoff) return;
    try {
      await navigator.clipboard.writeText(whatsappHandoff.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Appointment Booking Section */}
      <section
        id="booking"
        className="relative bg-[#FFFFFF] py-24 md:py-32 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Left Intro Column */}
            <div data-reveal="left" className="lg:col-span-5">
              <p className="text-[12px] tracking-[0.2em] text-[#8C635E] uppercase">
                Reservations
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#302522]">
                Book Your <em className="italic">Appointment.</em>
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-[1.75] font-light text-[#5C4B46]">
                Share your preferred treatment, date, and time below. Submitting
                opens a pre-filled WhatsApp request with our studio—your session is
                confirmed once our artist replies with availability.
              </p>

              <div className="mt-10 space-y-5 border-t border-[#302522]/12 pt-8 text-[13px] text-[#5C4B46]">
                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8C635E]" strokeWidth={1.5} aria-hidden="true" />
                  <p>
                    Direct concierge chat via WhatsApp. No automated payment or fake
                    instant confirmation—every booking is personally reviewed.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8C635E]" strokeWidth={1.5} aria-hidden="true" />
                  <p>
                    Typical response within studio hours ({STUDIO_CONFIG.hours[0].time}).
                  </p>
                </div>
              </div>
            </div>

            {/* Right Booking Form */}
            <div data-reveal="right" className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 border border-[#302522]/10 bg-[#F8F5F0] p-7 sm:p-10 md:p-12"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#302522] uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g. Priya Sharma"
                      className="w-full border border-[#302522]/18 bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#302522] placeholder:text-[#5C4B46]/50 focus:border-[#302522] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-[12px] text-[#8E3530]" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#302522] uppercase"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+91 98765 43210"
                      className="w-full border border-[#302522]/18 bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#302522] placeholder:text-[#5C4B46]/50 focus:border-[#302522] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[12px] text-[#8E3530]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Select Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#302522] uppercase"
                  >
                    Select Service *
                  </label>
                  <select
                    id="booking-service"
                    required
                    value={form.serviceId}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({ ...prev, serviceId: val }));
                      onServiceChange(val);
                      if (errors.serviceId) setErrors((prev) => ({ ...prev, serviceId: undefined }));
                    }}
                    className="w-full cursor-pointer border border-[#302522]/18 bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#302522] focus:border-[#302522] focus:outline-none"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title} — from {service.price} ({service.duration})
                      </option>
                    ))}
                  </select>
                  {errors.serviceId && (
                    <p className="mt-1.5 text-[12px] text-[#8E3530]" role="alert">
                      {errors.serviceId}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#302522] uppercase"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={form.date}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, date: e.target.value }));
                        if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                      }}
                      className="w-full border border-[#302522]/18 bg-[#FFFFFF] px-4 py-3 text-[14px] tabular-nums text-[#302522] focus:border-[#302522] focus:outline-none"
                    />
                    {errors.date && (
                      <p className="mt-1.5 text-[12px] text-[#8E3530]" role="alert">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {/* Preferred Time */}
                  <div>
                    <label
                      htmlFor="booking-time"
                      className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#302522] uppercase"
                    >
                      Preferred Time *
                    </label>
                    <select
                      id="booking-time"
                      required
                      value={form.time}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, time: e.target.value }));
                        if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                      }}
                      className="w-full cursor-pointer border border-[#302522]/18 bg-[#FFFFFF] px-4 py-3 text-[14px] tabular-nums text-[#302522] focus:border-[#302522] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p className="mt-1.5 text-[12px] text-[#8E3530]" role="alert">
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label
                    htmlFor="booking-message"
                    className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#302522] uppercase"
                  >
                    Additional Message (Optional)
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share nail shape preferences, bridal dates, or removal needs..."
                    className="w-full resize-none border border-[#302522]/18 bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#302522] placeholder:text-[#5C4B46]/50 focus:border-[#302522] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <MagneticButton>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2.5 bg-[#302522] px-8 py-4 text-[12px] font-medium tracking-[0.14em] text-[#F8F5F0] uppercase whitespace-nowrap shrink-0 transition-colors duration-300 hover:bg-[#4B3A35]"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      <span>Send Request via WhatsApp</span>
                    </button>
                  </MagneticButton>

                  <p className="text-[11px] text-[#5C4B46]">
                    Demo WhatsApp target: {STUDIO_CONFIG.phoneDisplay}
                  </p>
                </div>

                {/* Honest WhatsApp Handoff Summary */}
                {whatsappHandoff && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 border border-[#8C635E]/35 bg-[#FFFFFF] p-5"
                  >
                    <p className="font-serif text-xl text-[#302522]">
                      Your WhatsApp request is ready
                    </p>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#5C4B46]">
                      We prepared your appointment inquiry below. Your slot is{' '}
                      <strong className="font-medium text-[#302522]">
                        not yet confirmed
                      </strong>{' '}
                      until the studio replies on WhatsApp. If WhatsApp did not open
                      automatically, use the button below.
                    </p>

                    <pre className="mt-4 max-h-40 overflow-auto whitespace-pre-wrap border border-[#302522]/10 bg-[#F8F5F0] p-3 font-sans text-[12px] leading-relaxed text-[#302522]">
                      {whatsappHandoff.messageText}
                    </pre>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappHandoff.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#302522] px-5 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#F8F5F0] uppercase transition-colors hover:bg-[#4B3A35]"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex cursor-pointer items-center gap-2 border border-[#302522]/25 px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#302522] uppercase transition-colors hover:border-[#302522]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Studio Location Section */}
      <section
        id="contact"
        className="relative border-t border-[#302522]/10 bg-[#F8F5F0] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            {/* Contact Info */}
            <div data-reveal="left" className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-[12px] tracking-[0.2em] text-[#8C635E] uppercase">
                  Visit the Studio
                </p>
                <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] text-[#302522]">
                  Contact &amp; <em className="italic">Location.</em>
                </h2>

                <div className="mt-10 space-y-7 text-[14px] text-[#5C4B46]">
                  <div className="flex items-start gap-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8C635E]" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#302522]">
                        {STUDIO_CONFIG.addressLine1}
                      </p>
                      <p>{STUDIO_CONFIG.addressLine2}</p>
                      <p className="mt-1 text-[12px] text-[#8C635E]">
                        {STUDIO_CONFIG.addressNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8C635E]" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <a
                        href={`tel:${STUDIO_CONFIG.phoneHref}`}
                        className="editorial-underline font-medium text-[#302522]"
                      >
                        {STUDIO_CONFIG.phoneDisplay}
                      </a>
                      <p className="mt-1 text-[13px]">{STUDIO_CONFIG.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8C635E]" strokeWidth={1.5} aria-hidden="true" />
                    <div className="space-y-1">
                      {STUDIO_CONFIG.hours.map((entry) => (
                        <p key={entry.days} className="flex justify-between gap-6">
                          <span className="text-[#302522]">{entry.days}</span>
                          <span className="tabular-nums">{entry.time}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#302522] px-6 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#F8F5F0] uppercase transition-colors hover:bg-[#4B3A35]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>WhatsApp Studio</span>
                </a>
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#302522]/25 px-6 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#302522] uppercase transition-colors hover:border-[#302522]"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Styled Google Maps Embed Placeholder Card */}
            <div data-reveal="right" className="lg:col-span-7">
              <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden border border-[#302522]/12 bg-[#ECE3DA] p-8 md:p-10">
                {/* Architectural abstract street-grid line drawing */}
                <svg
                  viewBox="0 0 800 460"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="800" height="460" fill="#ECE3DA" />
                  <path d="M0 120 H800 M0 250 H800 M0 370 H800" stroke="#D7C5B8" strokeWidth="14" />
                  <path d="M160 0 V460 M360 0 V460 M590 0 V460" stroke="#D7C5B8" strokeWidth="12" />
                  <path d="M0 70 L800 410" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
                  <path d="M260 0 L480 460" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6" />
                  <rect x="380" y="140" width="190" height="90" fill="#E3D2C6" />
                  <rect x="180" y="270" width="160" height="80" fill="#DFCBC0" />
                  <circle cx="400" cy="230" r="36" fill="#EBCFD0" opacity="0.6" />
                  <circle cx="400" cy="230" r="8" fill="#302522" />
                  <circle cx="400" cy="230" r="18" fill="none" stroke="#302522" strokeWidth="1" strokeDasharray="3 3" />
                </svg>

                <div className="relative z-10 max-w-xs bg-[#F8F5F0]/92 px-5 py-3.5 backdrop-blur-xs">
                  <p className="text-[11px] tracking-[0.16em] text-[#8C635E] uppercase">
                    Map Embed Placeholder
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#302522]">
                    {STUDIO_CONFIG.brandName}
                  </p>
                </div>

                <div className="relative z-10 flex flex-col justify-between gap-4 border border-[#302522]/12 bg-[#F8F5F0]/95 p-6 backdrop-blur-xs sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[14px] font-medium text-[#302522]">
                      {STUDIO_CONFIG.addressLine1}, {STUDIO_CONFIG.addressLine2}
                    </p>
                    <p className="mt-1 text-[12px] text-[#5C4B46]">
                      Replace this placeholder with your live Google Maps iframe when deploying for the client.
                    </p>
                  </div>

                  <a
                    href={STUDIO_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 border border-[#302522] px-5 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#302522] uppercase whitespace-nowrap transition-colors hover:bg-[#302522] hover:text-[#F8F5F0]"
                  >
                    <span>Open Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
