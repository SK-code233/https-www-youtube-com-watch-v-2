import React from "react";

export default function TripCard({ trip, compact = false }) {
  const canRegister = trip.status === "open";
  return (
    <article className={`catalog-trip-card ${compact ? "catalog-trip-card-compact" : ""}`}>
      <a href={`#/trips/${trip.slug}`} className="catalog-trip-image-link" aria-label={`View details for ${trip.title}`}>
        <img src={trip.image} alt={trip.imageAlt} loading="lazy" />
        <span className={`trip-status-badge ${canRegister ? "trip-status-open" : "trip-status-sample"}`}>
          {trip.statusLabel}
        </span>
        {trip.sampleOnly && <span className="sample-image-label">UPCOMING TRIP</span>}
      </a>
      <div className="catalog-trip-content">
        <p className="eyebrow">{trip.region} <i>·</i> {trip.category}</p>
        <h3><a href={`#/trips/${trip.slug}`}>{trip.title}</a></h3>
        <p className="catalog-trip-description">{trip.description}</p>
        <dl className="catalog-trip-facts">
          <div><dt>DATE</dt><dd>{trip.date}</dd></div>
          <div><dt>FROM</dt><dd>{trip.priceLabel}</dd></div>
        </dl>
        {trip.sampleOnly && <p className="sample-warning">Sample details only. This trip is not currently offered.</p>}
        <div className="catalog-trip-actions">
          <a className="text-link" href={`#/trips/${trip.slug}`}>View details <span aria-hidden="true">↗</span></a>
          {canRegister
            ? <a className="button button-coral" href={`#/register/${trip.slug}`}>Register now <span aria-hidden="true">↗</span></a>
            : <span className="trip-coming-label">Coming soon</span>}
        </div>
      </div>
    </article>
  );
}
