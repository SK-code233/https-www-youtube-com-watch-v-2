import React, { useMemo, useState } from "react";
import Wordmark from "../components/Wordmark";
import TripCard from "../components/TripCard";
import { trips, tripCategories, tripRegions } from "../data/trips";

export default function TripsCatalogPage() {
  const [region, setRegion] = useState("all");
  const [category, setCategory] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [search, setSearch] = useState("");
  const filteredTrips = useMemo(() => trips.filter((trip) => {
    const matchesRegion = region === "all" || trip.region === region;
    const matchesCategory = category === "all" || trip.category === category;
    const matchesAvailability = availability === "all" || (availability === "open" ? trip.status === "open" : trip.sampleOnly);
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${trip.title} ${trip.destination} ${trip.region}`.toLowerCase().includes(query);
    return matchesRegion && matchesCategory && matchesAvailability && matchesSearch;
  }), [region, category, availability, search]);

  return (
    <main className="trips-catalog-page">
      <header className="trips-catalog-header"><a className="catalog-back-link" href="/#top">← Home</a><Wordmark homeHref="/#top" /><a href="#/register/afadjato-one-day-adventure" className="button button-dark">Register for Afadjato ↗</a></header>
      <section className="trips-catalog-hero">
        <p className="eyebrow">GHANA, ONE GOOD JOURNEY AT A TIME</p>
        <h1>Trips <em>& tours.</em></h1>
        <p>From coastal stories to green highlands, discover journeys around Ghana. Afadjato is open for registration; other trips below are ideas for future planning.</p>
      </section>
      <section className="trips-catalog-content" aria-labelledby="trip-list-title">
        <div className="trips-list-heading"><div><p className="eyebrow">FIND YOUR KIND OF OUTING</p><h2 id="trip-list-title">Explore Ghana</h2></div><span>{filteredTrips.length} {filteredTrips.length === 1 ? "trip" : "trips"}</span></div>
        <div className="trip-filters" aria-label="Filter trips">
          <label>Search<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search a place" /></label>
          <label>Region<select value={region} onChange={(event) => setRegion(event.target.value)}><option value="all">All regions</option>{tripRegions.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Experience<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All experiences</option>{tripCategories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Availability<select value={availability} onChange={(event) => setAvailability(event.target.value)}><option value="all">All trips</option><option value="open">Registration open</option><option value="sample">Coming soon · </option></select></label>
        </div>
        {filteredTrips.length ? <div className="catalog-trip-grid">{filteredTrips.map((trip) => <TripCard key={trip.id} trip={trip} />)}</div> : <p className="no-trip-results">No trips match those filters. Try a wider search.</p>}
      </section>
      <section className="catalog-region-note"><span className="eyebrow">OUR HOME GROUND</span><p>Jerryko’s current trips are in Ghana. We may explore more of West Africa as the right journeys take shape.</p></section>
      <footer className="trip-product-footer"><Wordmark light homeHref="/#top" /><span>Trips rooted in Ghana.</span><a href="tel:+233257971698">Call 025 797 1698</a></footer>
    </main>
  );
}
