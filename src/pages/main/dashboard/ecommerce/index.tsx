import { PageMeta } from "@/components/shared/page-meta";

const PHONE_DISPLAY = "343-800-7674";
const PHONE_LINK = "tel:+13438007674";

const sampleTranscripts = [
{
caller: "Sample caller — dental clinic",
agent: "Mya",
time: "9:04 a.m.",
summary: "Asked to move a cleaning to Friday morning. Mya offered two open times and sent the request to staff to confirm.",
tag: "Booking request",
},
{
caller: "Sample caller — home services",
agent: "Sofia",
time: "10:17 a.m.",
summary: "Reported a leaking tap and asked about same-day service. Sofia captured the address, urgency, and callback number.",
tag: "Urgent",
},
{
caller: "Sample caller — salon",
agent: "Mya",
time: "11:42 a.m.",
summary: "Asked about colour appointments this weekend. Mya answered from the service list and held a tentative spot.",
tag: "New booking",
},
];

const sampleBookings = [
{ name: "Sample booking — A. Martin", detail: "Friday 9:30 a.m. · Cleaning", status: "Awaiting staff confirmation" },
{ name: "Sample booking — J. Lee", detail: "Friday 11:00 a.m. · Consultation", status: "Awaiting staff confirmation" },
{ name: "Sample booking — R. Patel", detail: "Saturday 10:15 a.m. · Follow-up visit", status: "Confirmed by staff" },
];

const industries = [
"Dental clinics",
"Medical and wellness clinics",
"Home services and trades",
"Salons and spas",
"Law offices",
"Auto repair",
"Restaurants",
"Real estate",
"Veterinary clinics",
"Property management",
"Fitness studios",
"Professional services",
];

function SampleBadge() {
return (
<span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
Sample
</span>
);
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
return (
<div className="mb-5">
<p className="text-xs font-bold uppercase tracking-widest text-blue-600">{eyebrow}</p>
<h2 className="mt-1 text-2xl font-bold text-gray-900">{title}</h2>
<p className="mt-2 max-w-3xl text-sm leading-6 text-gray-600">{text}</p>
</div>
);
}

const cardClass = "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-6";

export default function EcommercePage() {
return (
<>
<PageMeta
title="Call In Cue System | AI Phone Receptionist and Client Portal"
description="Call In Cue answers your phone with Mya and Sofia, captures transcripts and booking requests, and lets your staff confirm every booking. Call 343-800-7674."
/>

<div className="space-y-6 text-gray-800">
<section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
<div className="grid gap-8 p-6 md:p-10 xl:grid-cols-2">
<div>
<span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-blue-700">
Call In Cue System · Client portal
</span>
<h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
Every call answered. Every booking in cue.
</h1>
<p className="mt-4 max-w-xl text-base leading-7 text-gray-600">
Call In Cue is your AI phone receptionist and client portal in one. Mya and Sofia answer
when your team cannot, capture the details, and line up booking requests for your staff
to confirm — so no caller is left waiting on hold or lost to voicemail.
</p>
<div className="mt-6 flex flex-wrap gap-3">
<a href={PHONE_LINK} className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
Call {PHONE_DISPLAY}
</a>
<a href="#pricing" className="inline-flex items-center rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50">
See pricing
</a>
</div>
<p className="mt-4 text-sm text-gray-500">
Try it now: call <a href={PHONE_LINK} className="font-semibold text-blue-700">{PHONE_DISPLAY}</a> and hear Mya and Sofia in action.
</p>
</div>
<div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
<div className="flex items-center justify-between gap-3">
<h2 className="text-base font-bold text-gray-900">Today in your portal</h2>
<SampleBadge />
</div>
<p className="mt-1 text-xs text-gray-500">Sample data shown for illustration.</p>
<div className="mt-4 grid grid-cols-3 gap-3 text-center">
<div className="rounded-xl bg-white p-4 shadow-sm">
<p className="text-2xl font-bold text-gray-900">38</p>
<p className="mt-1 text-xs text-gray-500">Calls answered</p>
</div>
<div className="rounded-xl bg-white p-4 shadow-sm">
<p className="text-2xl font-bold text-gray-900">12</p>
<p className="mt-1 text-xs text-gray-500">Booking requests</p>
</div>
<div className="rounded-xl bg-white p-4 shadow-sm">
<p className="text-2xl font-bold text-gray-900">3</p>
<p className="mt-1 text-xs text-gray-500">To confirm</p>
</div>
</div>
<div className="mt-4 space-y-3">
<div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
<div>
<p className="text-sm font-semibold text-gray-900">Mya is answering</p>
<p className="text-xs text-gray-500">Warm, friendly greeting · bookings and questions</p>
</div>
<span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">Live</span>
</div>
<div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
<div>
<p className="text-sm font-semibold text-gray-900">Sofia is on backup</p>
<p className="text-xs text-gray-500">Calm, professional tone · overflow and after hours</p>
</div>
<span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-800">Ready</span>
</div>
</div>
</div>
</div>
</section>

<section className={cardClass}>
<SectionHeading eyebrow="Meet your receptionists" title="Mya and Sofia, on the line for you" text="Two voices, one cue. Pick the personality that fits your business, or let Mya take the first ring and Sofia cover overflow, lunch breaks, and after-hours calls." />
<div className="grid gap-4 md:grid-cols-2">
<div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
<div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">M</div>
<h3 className="mt-4 text-lg font-bold text-gray-900">Mya</h3>
<p className="mt-2 text-sm leading-6 text-gray-600">Warm and upbeat. Mya greets callers by your business name, answers common questions, and books appointments into your cue for staff to confirm.</p>
</div>
<div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
<div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-lg font-bold text-white">S</div>
<h3 className="mt-4 text-lg font-bold text-gray-900">Sofia</h3>
<p className="mt-2 text-sm leading-6 text-gray-600">Calm and precise. Sofia handles detailed intake, urgent requests, and after-hours calls, then sends your team a clear summary of every conversation.</p>
</div>
</div>
</section>

<div className="grid gap-6 xl:grid-cols-2">
<section className={cardClass}>
<div className="flex items-start justify-between gap-3">
<SectionHeading eyebrow="Inbox" title="Call transcripts, ready to read" text="Every call lands in your inbox with a transcript, a short summary, and the next step — no voicemail tag, no missed details." />
<SampleBadge />
</div>
<div className="space-y-3">
{sampleTranscripts.map((item) => (
<article key={item.caller} className="rounded-xl border border-gray-200 p-4">
<div className="flex flex-wrap items-center justify-between gap-2">
<h3 className="text-sm font-bold text-gray-900">{item.caller}</h3>
<span className="text-xs text-gray-500">{item.agent} · {item.time}</span>
</div>
<p className="mt-2 text-sm leading-6 text-gray-600">{item.summary}</p>
<span className="mt-3 inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">{item.tag}</span>
</article>
))}
</div>
<p className="mt-4 text-xs text-gray-500">Sample transcripts shown for illustration; your live inbox shows your real calls.</p>
</section>

<section className={cardClass}>
<div className="flex items-start justify-between gap-3">
<SectionHeading eyebrow="Bookings" title="Staff confirm every booking" text="Call In Cue holds the request and your staff stay in control. Nothing is final until your team confirms it in the portal." />
<SampleBadge />
</div>
<div className="space-y-3">
{sampleBookings.map((booking) => (
<article key={booking.name} className="rounded-xl border border-gray-200 p-4">
<div className="flex flex-wrap items-center justify-between gap-2">
<h3 className="text-sm font-bold text-gray-900">{booking.name}</h3>
<span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">{booking.status}</span>
</div>
<p className="mt-1 text-sm text-gray-600">{booking.detail}</p>
<div className="mt-3 flex gap-2">
<button type="button" className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700">Confirm booking</button>
<button type="button" className="rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50">Ask to reschedule</button>
</div>
</article>
))}
</div>
<p className="mt-4 text-xs text-gray-500">Sample bookings shown for illustration.</p>
</section>
</div>

<div className="grid gap-6 xl:grid-cols-2">
<section className={cardClass}>
<div className="flex items-start justify-between gap-3">
<SectionHeading eyebrow="Chat" title="Phone and chat, one cue" text="Website chat joins the same inbox as your calls, so a conversation that starts online can finish with a confirmed booking." />
<SampleBadge />
</div>
<div className="space-y-3 rounded-2xl bg-gray-50 p-4">
<div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white p-3 text-sm leading-6 text-gray-700 shadow-sm">Hi, do you have any openings this Friday morning?</div>
<div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-blue-600 p-3 text-sm leading-6 text-white shadow-sm">Hello, this is Mya from Call In Cue. Friday at 9:30 or 11:00 is open. Shall I hold one for staff to confirm?</div>
<div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white p-3 text-sm leading-6 text-gray-700 shadow-sm">9:30 works. Thank you!</div>
</div>
<p className="mt-4 text-xs text-gray-500">Sample chat shown for illustration.</p>
</section>

<section className={cardClass}>
<SectionHeading eyebrow="Voices" title="A voice that sounds like your business" text="Choose Mya for a friendly welcome or Sofia for a composed, professional tone. Your greeting, services, hours, and answers are scripted around how your team already speaks." />
<ul className="space-y-3 text-sm leading-6 text-gray-600">
<li className="rounded-xl border border-gray-200 p-4"><strong className="text-gray-900">Mya — warm and friendly.</strong> Great for clinics, salons, and family-run businesses.</li>
<li className="rounded-xl border border-gray-200 p-4"><strong className="text-gray-900">Sofia — calm and professional.</strong> Great for legal, medical, and after-hours intake.</li>
<li className="rounded-xl border border-gray-200 p-4"><strong className="text-gray-900">Your words, your way.</strong> Custom greeting, service list, and escalation rules for urgent calls.</li>
</ul>
</section>
</div>

<section className="rounded-3xl border border-blue-100 bg-blue-50 p-6 md:p-8">
<div className="grid items-center gap-6 md:grid-cols-[auto_1fr]">
<p className="text-6xl font-black tracking-tight text-blue-600">XL</p>
<div>
<h2 className="text-2xl font-bold text-gray-900">XL capacity for your busiest days</h2>
<p className="mt-2 max-w-3xl text-sm leading-6 text-gray-700">Monday-morning rush, a seasonal spike, or a promotion that makes the phone ring off the hook — Call In Cue scales up so callers are answered in parallel instead of hearing a busy signal. Your portal keeps every transcript and booking request in one tidy cue.</p>
</div>
</div>
</section>

<section className={cardClass}>
<SectionHeading eyebrow="Industries" title="Built for businesses that live on the phone" text="If a missed call means a missed appointment, Call In Cue was built for you." />
<ul className="flex flex-wrap gap-2">
{industries.map((industry) => (
<li key={industry} className="rounded-full border border-gray-200 bg-gray-50 px-3.5 py-2 text-sm font-medium text-gray-700">{industry}</li>
))}
</ul>
</section>

<section id="pricing" className={cardClass}>
<SectionHeading eyebrow="Pricing" title="Simple pricing to get in cue" text="Start with a pilot, lock in founding pricing while it lasts, or join at the regular rate. Call us and we will walk you through the right fit." />
<div className="grid gap-4 lg:grid-cols-3">
<article className="rounded-2xl border-2 border-blue-600 bg-white p-6 shadow-sm">
<p className="text-xs font-bold uppercase tracking-widest text-blue-700">Pilot</p>
<p className="mt-3 text-4xl font-bold text-gray-900">$499</p>
<p className="mt-1 text-sm font-semibold text-gray-700">plus $0.99/min</p>
<p className="mt-3 text-sm leading-6 text-gray-600">A low-risk pilot to hear Mya and Sofia answering your real calls, with transcripts and staff-confirmed bookings in your portal.</p>
<a href={PHONE_LINK} className="mt-5 inline-flex rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Start the pilot · {PHONE_DISPLAY}</a>
</article>
<article className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
<p className="text-xs font-bold uppercase tracking-widest text-gray-500">Founding</p>
<p className="mt-3 text-4xl font-bold text-gray-900">$799</p>
<p className="mt-1 text-sm font-semibold text-gray-700">founding rate</p>
<p className="mt-3 text-sm leading-6 text-gray-600">Founding pricing for early businesses that want Call In Cue set up around their services, hours, and voice.</p>
<a href={PHONE_LINK} className="mt-5 inline-flex rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-100">Claim founding pricing</a>
</article>
<article className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
<p className="text-xs font-bold uppercase tracking-widest text-gray-500">Regular</p>
<p className="mt-3 text-4xl font-bold text-gray-900">$999</p>
<p className="mt-1 text-sm font-semibold text-gray-700">regular rate</p>
<p className="mt-3 text-sm leading-6 text-gray-600">The regular rate for the full Call In Cue System: portal, transcripts, chat, voices, and staff-confirmed bookings.</p>
<a href={PHONE_LINK} className="mt-5 inline-flex rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-100">Talk to us · {PHONE_DISPLAY}</a>
</article>
</div>
</section>
</div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   </>+                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          </>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          );                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      );
}
