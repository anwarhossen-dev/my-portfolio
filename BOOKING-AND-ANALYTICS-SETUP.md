# Booking and Analytics Setup

## Google Calendar appointment booking

The booking dialog no longer fabricates a confirmed appointment or displays the generic `https://meet.google.com/new` URL as a meeting room.

1. Open Google Calendar using the Google account that owns your availability.
2. Create an **Appointment schedule** and configure actual availability, duration, buffer time, booking window, and timezone.
3. Enable Google Meet video conferencing for booked appointments, if available on your Google account and plan.
4. Copy the public booking page URL.
5. Add it to the Vercel project's Production environment variables as `VITE_GOOGLE_BOOKING_URL`.
6. Redeploy the project.
7. Test booking with a second email address. Confirm the event and Meet link appear in the calendar and attendee email.

Until that URL is configured, visitors can submit a consultation request. The UI explicitly describes it as a request and never as a confirmed appointment. Request email delivery uses the existing FormSubmit endpoint and may require its initial email activation. Test delivery before relying on it.

## Google Analytics 4

1. Create a GA4 property and add a Web data stream for `https://anwarhossen.vercel.app`.
2. Copy the Measurement ID (format `G-XXXXXXXXXX`).
3. Add `VITE_GA_MEASUREMENT_ID` to Vercel Production environment variables.
4. Redeploy and verify the site in GA4 Realtime / DebugView.

The analytics helper is disabled when the Measurement ID is absent or invalid. It currently records booking-page opens and consultation-request submissions.

## Local development

Copy `.env.example` to `.env.local`, fill in the values, and restart Vite. These are public client-side configuration values; never put Google OAuth client secrets, service-account keys, or private API credentials in VITE_ variables.

## Important limitation

The public Google Calendar appointment schedule is the availability and booking source of truth. The portfolio does not create Calendar events or Meet conference links itself. Do not claim a booking is confirmed based on a click or a locally generated calendar template.
