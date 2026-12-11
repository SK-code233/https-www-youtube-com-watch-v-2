import React from "react";
import Wordmark from "../components/Wordmark";
import { trips } from "../data/trips";

function DetailList({ title, items }) {
  if (!items?.length) return null;
  return <section className="trip-detail-block"><h2>{title}</h2><ul className="trip-detail-list">{items.map((item) => <li key={item}><span aria-hidden="true">✳</span>{item}</li>)}</ul></section>;
}

export default function TripDetailsPage({ trip }) {
  return (
    <main className="trip-product-page">
      <header className="trip-product-header"><a href="#/trips" className="trip-back-link">← All trips</a><Wordmark homeHref="/#top" /><a className="button button-dark" href={trip.sampleOnly ? "tel:+233257971698" : `#/register/${trip.slug}`}>{trip.sampleOnly ? "Ask about future trips" : "Register now"} ↗</a></header>
      <section className="trip-product-hero">
        <img src={trip.image} alt={trip.imageAlt} />
        <div className="trip-product-shade" />
        <div className="trip-product-hero-copy">
          <p className="eyebrow">{trip.region} · {trip.category}</p>
          <h1>{trip.title}</h1>
          <p>{trip.destination}</p>
        </div>
        <span className={`trip-detail-status ${trip.status === "open" ? "trip-status-open" : "trip-status-sample"}`}>{trip.statusLabel}</span>
      </section>
      <div className="trip-product-layout">
        <article className="trip-product-story">
          {trip.sampleOnly && <div className="sample-disclaimer"><strong>UPCOMING TRIP — COMING SOON</strong><p>{trip.bookingNote}</p></div>}
          <p className="eyebrow">THE EXPERIENCE</p>
          <h2>{trip.shortTitle}</h2>
          <p className="trip-overview">{trip.description}</p>
          <div className="trip-facts">
            <div><span>DATE</span><b>{trip.date}</b></div>
            <div><span>DURATION</span><b>{trip.duration}</b></div>
            <div><span>DEPARTURE</span><b>{trip.departure}{trip.status === "open" ? ` · ${trip.departureTime}` : ""}</b></div>
          </div>
          {trip.status === "open" && <p className="capacity-note"><strong>Capacity listed: {trip.capacity} places.</strong> Remaining availability is checked by the organizer; this site does not show a live count.</p>}
          <DetailList title="Places of interest" items={trip.places} />
{/*           <DetailList title={trip.sampleOnly ? "Sample package highlights" : "Additional stops & experiences"} items={trip.additionalStops} /> */}
          {trip.additionalStopsNote && <p className="trip-small-note">{trip.additionalStopsNote}</p>}
{/*           <DetailList title={trip.sampleOnly ? "Sample inclusions" : "Your package includes"} items={trip.includes} /> */}
{/*           <DetailList title="A few trip highlights" items={trip.highlights} /> */}
          {trip.faqs?.length > 0 && <section className="trip-detail-block"><h2>Good to know</h2><div className="trip-faqs">{trip.faqs.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>}
          <div className="trip-contact-strip"><p>Questions before you register?</p><a href="tel:+233257971698">025 797 1698</a><a href="tel:+233208102266">020 810 2266</a><a href="https://wa.me/233257971698" target="_blank" rel="noreferrer">WhatsApp ↗</a></div>
        </article>
        <aside className="trip-registration-card">
          <p className="eyebrow">{trip.sampleOnly ? "FUTURE TRIP IDEA" : "YOUR NEXT ADVENTURE"}</p>
          <h2>{trip.priceLabel}</h2>
          {trip.sampleOnly ? <><p>Dates, prices and package details on this page are examples only.</p><a className="button button-dark" href="tel:+233257971698">Ask about future trips ↗</a></> : <><p>{trip.statusLabel}</p><p className="trip-side-date">{trip.date} · {trip.duration}</p><a className="button button-coral" href={`#/register/${trip.slug}`}>Register for this trip ↗</a><p className="trip-booking-note">{trip.bookingNote}</p></>}
          <div className="trip-contact-mini"><span>NEED HELP?</span><a href="tel:+233257971698">025 797 1698</a><a href="tel:+233208102266">020 810 2266</a></div>
        </aside>
      </div>
      <footer className="trip-product-footer"><Wordmark light homeHref="/#top" /><span>Good journeys start with a conversation.</span><a href="#/trips">Back to Trips & Tours ↑</a></footer>
    </main>
  );
}
