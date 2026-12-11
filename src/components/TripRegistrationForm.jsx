import React, { useState } from "react";

function makeReference() {
  const token = typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID().split("-")[0].toUpperCase()
    : Math.random().toString(36).slice(2, 10).toUpperCase();
  return `JKT-${new Date().getFullYear()}-${token}`;
}

export default function TripRegistrationForm({ trip }) {
  const [packageType, setPackageType] = useState("single");
  const [participants, setParticipants] = useState(1);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const endpoint = import.meta.env.VITE_REGISTRATION_ENDPOINT;
  const doublePackage = packageType === "double";
  const total = doublePackage
    ? Math.ceil(participants / 2) * trip.packagePrices.double
    : participants * trip.packagePrices.single;

  function changePackage(value) {
    setPackageType(value);
    if (value === "double" && participants % 2 !== 0) setParticipants(Math.min(participants + 1, 50));
  }

  async function submit(event) {
    event.preventDefault();
    if (!endpoint || endpoint.includes("REPLACE_WITH_FORM_ID")) {
      setMessage("Registration is not connected yet. No details were sent. Please call Jerryko to register.");
      return;
    }
    setSending(true);
    setMessage("");
    setReference("");
    const form = event.currentTarget;
    const ref = makeReference();
    const data = new FormData(form);
    data.set("registration_reference", ref);
    data.set("registration_status", "Pending Confirmation");
    data.set("trip_id", trip.id);
    data.set("trip_title", trip.title);
    data.set("package", packageType);
    data.set("participants", String(participants));
    data.set("estimated_total_ghs", String(total));
    data.set("_subject", `Pending trip registration ${ref}: ${trip.title}`);
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
      if (!response.ok) throw new Error("The organizer could not receive the request.");
      form.reset();
      setPackageType("single");
      setParticipants(1);
      setReference(ref);
      setMessage("Request received as Pending Confirmation. The team will verify availability and payment before confirming your place.");
    } catch {
      setMessage("We couldn’t send your request. Please call Jerryko using one of the numbers below.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <input type="hidden" name="trip" value={trip.title} />
      <input type="hidden" name="departure" value={`${trip.departure}, ${trip.departureTime}`} />
      <label>Full name
        <input name="full_name" autoComplete="name" required maxLength={100} />
      </label>
      <label>Phone number
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="e.g. 024 000 0000" required maxLength={30} />
      </label>
      <label>Email address
        <input name="email" type="email" autoComplete="email" required maxLength={254} />
      </label>
      <label>Package
        <select name="package_choice" value={packageType} onChange={(event) => changePackage(event.target.value)}>
          <option value="single">Single · GH₵500 per person</option>
          <option value="double">Double · GH₵900 per pair</option>
        </select>
      </label>
      <label>Number of participants
        <input
          name="participant_count"
          type="number"
          min={doublePackage ? 2 : 1}
          max="50"
          step={doublePackage ? 2 : 1}
          value={participants}
          onChange={(event) => setParticipants(Math.max(doublePackage ? 2 : 1, Math.min(50, Number(event.target.value) || 1)))}
          required
        />
      </label>
      <div className="booking-total"><span>Estimated total</span><strong>GH₵{total.toLocaleString("en-GH")}</strong><small>Pending confirmation; no payment is collected here.</small></div>
      <label>Pickup location
        <input name="pickup_location" value={`${trip.departure} · ${trip.departureTime}`} readOnly />
      </label>
      <label>Additional requests <span className="optional-label">Optional</span>
        <textarea name="additional_requests" rows="3" maxLength={500} placeholder="Share any trip questions or requests." />
      </label>
      <label className="booking-consent">
        <input name="booking_terms_acknowledged" type="checkbox" value="yes" required />
        <span>I understand this request is pending. Jerryko must confirm availability and payment before the booking is final.</span>
      </label>
      <label className="booking-consent">
        <input name="guardian_confirmation" type="checkbox" value="yes" required />
        <span>If a participant is under 18, a parent or guardian is submitting this form or has approved it.</span>
      </label>
      <button type="submit" className="button button-coral booking-submit" disabled={sending}>
        {sending ? "Sending request…" : "Submit registration request"} <span aria-hidden="true">↗</span>
      </button>
      <p className="booking-status" role="status" aria-live="polite">
        {message}{reference && <><br /><strong>Reference: {reference}</strong></>}
      </p>
      <p className="booking-next-step">After submission, wait for the organizer to confirm a place and explain payment. Do not treat this request as a confirmed booking.</p>
    </form>
  );
}
