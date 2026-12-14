import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaVideo, FaTimes, FaCalendarAlt, FaEnvelope, FaUser, FaClock, FaGlobe, FaExternalLinkAlt } from 'react-icons/fa';
import { PERSONAL_INFO } from '../constants';
import { trackEvent } from '../utils/analytics';

const BookingModal = ({ isOpen, onClose }) => {
  const bookingUrl = import.meta.env.VITE_GOOGLE_BOOKING_URL;
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState(() => new Date(Date.now() + 86400000).toLocaleDateString('en-CA'));
  const [preferredTime, setPreferredTime] = useState('20:00');
  const [agenda, setAgenda] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('');
  const [confirmedMeeting, setConfirmedMeeting] = useState(null);

  useEffect(() => {
    if (isOpen) trackEvent('booking_modal_open');
  }, [isOpen]);

  const openBookingPage = () => {
    if (!bookingUrl) return;
    trackEvent('booking_page_open', { booking_provider: 'google_calendar' });
    window.open(bookingUrl, '_blank', 'noopener,noreferrer');
  };

  const submitRequest = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus('');
    setConfirmedMeeting(null);

    try {
      let sent = false;
      let meetingData = null;

      if (import.meta.env.PROD) {
        try {
          const apiRes = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              type: 'booking',
              name,
              email,
              preferredDate,
              preferredTime,
              timeZone,
              agenda: agenda || 'General project consultation'
            })
          });
          if (apiRes.ok) {
            const apiData = await apiRes.json().catch(() => ({}));
            if (apiData.success) {
              sent = true;
              meetingData = apiData;
            }
          }
        } catch (_) {}
      }

      if (!sent) {
        const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
        const useWeb3 = Boolean(web3Key && !web3Key.includes('your') && web3Key.length > 5);

        const response = useWeb3
          ? await fetch('https://api.web3forms.com/submit', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify({
                access_key: web3Key,
                from_name: `${name} via Portfolio Booking`,
                subject: `Consultation request from ${name}`,
                name,
                email,
                replyto: email,
                message: `Preferred Date: ${preferredDate || 'Flexible'}\nPreferred Time: ${preferredTime}\nTimezone: ${timeZone}\nAgenda: ${agenda || 'General project consultation'}`
              })
            })
          : await fetch('https://formsubmit.co/ajax/anwarhossendeveloper21@gmail.com', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify({
                _subject: `Consultation request from ${name}`,
                name,
                email,
                preferred_date: preferredDate || 'Flexible',
                preferred_time: preferredTime,
                timezone: timeZone,
                agenda: agenda || 'General project consultation',
                _template: 'table'
              })
            });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || !(result.success === true || result.success === 'true')) {
          throw new Error('The request could not be confirmed by the email service.');
        }
      }

      trackEvent('booking_request_submitted', { booking_provider: meetingData ? 'gmail_smtp_instant' : 'email_request' });
      if (meetingData?.meetingLink) {
        setConfirmedMeeting(meetingData);
        setStatus(`Meeting scheduled for ${meetingData.scheduledDate} at ${meetingData.scheduledTime}! A confirmation email with the video meeting link and calendar invite (.ics) has been sent to both you and Anwar.`);
      } else {
        setStatus('Your consultation request was sent. I will email you to confirm an available time and share the meeting invitation.');
      }
      setName('');
      setEmail('');
      setAgenda('');
    } catch (error) {
      setStatus('We could not verify delivery of your request. Please email anwarhossendeveloper21@gmail.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-y-auto bg-slate-950/85 p-4 backdrop-blur-md">
        <motion.button
          type="button"
          aria-label="Close booking dialog"
          className="fixed inset-0 cursor-default"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          className="relative z-10 my-8 w-full max-w-xl rounded-3xl border border-slate-700 bg-slate-900 p-6 text-white shadow-2xl sm:p-8"
        >
          <div className="mb-6 flex items-start justify-between border-b border-slate-800 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600">
                <FaVideo className="text-xl" />
              </div>
              <div>
                <h2 id="booking-title" className="text-xl font-bold">Book a consultation</h2>
                <p className="mt-1 text-xs text-slate-400">With {PERSONAL_INFO.name}</p>
              </div>
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="rounded-xl bg-slate-800 p-3 text-slate-300 hover:bg-slate-700">
              <FaTimes />
            </button>
          </div>

          <div className="mb-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-sm text-slate-200">
            <div className="mb-2 flex items-center gap-2 font-semibold text-cyan-300"><FaGlobe /> Your timezone: {timeZone}</div>
            {bookingUrl
              ? 'Choose an available time on Google Calendar. Google will show the confirmed appointment details and meeting information.'
              : 'Online self-service booking is being configured. You can send a consultation request below; no appointment or Google Meet link is created until a time is confirmed.'}
          </div>

          {bookingUrl && (
            <button type="button" onClick={openBookingPage} className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-bold text-white transition hover:bg-cyan-400">
              <FaCalendarAlt /> View available times <FaExternalLinkAlt className="text-xs" />
            </button>
          )}

          <form onSubmit={submitRequest} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-slate-300">
                <span className="mb-2 flex items-center gap-2"><FaUser /> Full name</span>
                <input required minLength={2} maxLength={100} value={name} onChange={e => setName(e.target.value)} autoComplete="name" className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-3 text-sm text-white outline-none focus:border-cyan-500" placeholder="Your name" />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                <span className="mb-2 flex items-center gap-2"><FaEnvelope /> Email address</span>
                <input required type="email" maxLength={254} value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-3 text-sm text-white outline-none focus:border-cyan-500" placeholder="you@example.com" />
              </label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-slate-300">
                <span className="mb-2 flex items-center gap-2"><FaCalendarAlt /> Meeting date</span>
                <input required type="date" min={new Date().toLocaleDateString('en-CA')} value={preferredDate} onChange={e => setPreferredDate(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-3 text-sm text-white outline-none focus:border-cyan-500" />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                <span className="mb-2 flex items-center gap-2"><FaClock /> Meeting time</span>
                <input required type="time" value={preferredTime} onChange={e => setPreferredTime(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-3 text-sm text-white outline-none focus:border-cyan-500" />
              </label>
            </div>
            <label className="block text-xs font-semibold text-slate-300">
              Project or meeting topic (optional)
              <textarea rows={3} maxLength={2000} value={agenda} onChange={e => setAgenda(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-3 text-sm text-white outline-none focus:border-cyan-500" placeholder="Briefly describe what you would like to discuss..." />
            </label>
            <button disabled={submitting} type="submit" className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? 'Scheduling meeting...' : 'Schedule Meeting & Get Link'}
            </button>
            {status && (
              <div role="status" aria-live="polite" className="space-y-3 rounded-xl border border-slate-700 bg-slate-800 p-4 text-sm text-slate-200">
                <p>{status}</p>
                {confirmedMeeting?.meetingLink && (
                  <a
                    href={confirmedMeeting.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-400"
                  >
                    <FaVideo /> Join Video Meeting Now <FaExternalLinkAlt className="text-[10px]" />
                  </a>
                )}
              </div>
            )}
          </form>

          <p className="mt-4 text-center text-xs text-slate-500">
            Prefer email? <a className="text-cyan-400 underline" href="mailto:anwarhossendeveloper21@gmail.com">Contact Anwar directly</a>.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookingModal;
