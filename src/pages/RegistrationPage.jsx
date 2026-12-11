import React from "react";
import Wordmark from "../components/Wordmark";
import TripRegistrationForm from "../components/TripRegistrationForm";

export default function RegistrationPage({ trip }) {
  if (trip.sampleOnly) {
    return <main className="registration-page"><header className="trips-catalog-header"><a className="catalog-back-link" href={`#/trips/${trip.slug}`}>← Trip details</a><Wordmark homeHref="/#top" /></header><section className="sample-registration-message"><span className="trip-status-badge trip-status-sample">COMING SOON · </span><h1>Registration isn’t open for this upcoming trip.</h1><p>The date and price are examples only. Call Jerryko to ask about future Ghana trips.</p><a className="button button-dark" href="tel:+233257971698">Call 025 797 1698</a></section></main>;
  }
  return (
    <main className="registration-page">
      <header className="trips-catalog-header"><a className="catalog-back-link" href={`#/trips/${trip.slug}`}>← Trip details</a><Wordmark homeHref="/#top" /></header>
      <div className="registration-page-layout">
        <section className="registration-trip-summary">
          <p className="eyebrow">REGISTRATION REQUEST · PENDING CONFIRMATION</p>
          <h1>{trip.title}</h1>
          <p>{trip.destination} · {trip.region}</p>
          <div className="registration-summary-facts"><span>{trip.date}</span><span>{trip.departure} · {trip.departureTime}</span><span>Up to {trip.capacity} event places listed; availability is confirmed by Jerryko.</span></div>
          <h2>Package options</h2>
          <div className="package-option"><div><b>Single</b><small>1 person</small></div><strong>GH₵500</strong></div>
          <div className="package-option"><div><b>Double</b><small>2 people</small></div><strong>GH₵900</strong></div>
          <p className="pending-payment-note">Submitting this form creates a pending request only. Jerryko will confirm available places and explain payment. Do not send payment before confirmation.</p>
        </section>
        <section className="registration-form-panel"><p className="eyebrow">YOUR TRIP REQUEST</p><h2>Let’s get you on the list.</h2><TripRegistrationForm trip={trip} /></section>
      </div>
      <footer className="trip-product-footer"><Wordmark light homeHref="/#top" /><span>Need help? Call 025 797 1698</span><a href="tel:+233208102266">020 810 2266</a></footer>
    </main>
  );
}
