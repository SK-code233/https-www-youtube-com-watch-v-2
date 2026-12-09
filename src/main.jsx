import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import VideoFeature from "./components/VideoFeature";
import heroPhoto from "../imges/ifeoluwa-b--CgUhaShACE-unsplash.jpg";
import ghanaPhoto from "../imges/ashraf-balogun-xIF_7gSvN8g-unsplash.jpg";
import moroccoPhoto from "../imges/creab-thepolymath-1TQbO0trc6c-unsplash.jpg";
import peruPhoto from "../imges/pexels-twinkles_photos-414046518-35840420.jpg";
import japanPhoto from "../imges/nathan-anderson-ZjOQmOOWmGs-unsplash.jpg";
import guidePhoto from "../imges/sylvia-szekely-jv1hChnGHyE-unsplash.jpg";
import foodPhoto from "../imges/gourmet-lenz-ni4X1aMR9EA-unsplash.jpg";
import naturePhoto from "../imges/pexels-hashtag-melvin-1163687-5021646.jpg";
import restPhoto from "../imges/pexels-perry-tintin-1487564-12044802.jpg";
import culturePhoto from "../imges/emmanuel-yeboah-okine-Ji7swF510oM-unsplash.jpg";
import journalOnePhoto from "../imges/pexels-kh-ali-li-2787815.jpg";
import journalTwoPhoto from "../imges/pexels-ana-kenk-2159501753-37539846.jpg";
import journalThreePhoto from "../imges/emmanuel-yeboah-okine-pq66fmckyGE-unsplash.jpg";
import travelFilm from "../imges/jerykoVideo.mp4";
import { useForm, ValidationError } from "@formspree/react";

const photos = {
  hero: heroPhoto,
  ghana: ghanaPhoto,
  morocco: moroccoPhoto,
  peru: peruPhoto,
  japan: japanPhoto,
  guide: guidePhoto,
  food: foodPhoto,
  nature: naturePhoto,
  rest: restPhoto,
  culture: culturePhoto,
  journal1: journalOnePhoto,
  journal2: journalTwoPhoto,
  journal3: journalThreePhoto,
  afadjato:
    "https://visitghana.com/wp-content/uploads/2025/04/8723-mountain-afadja-afadjato.jpg",
};

const heroSlides = [
  {
    kicker: "GHANA, A LITTLE CLOSER",
    firstLine: "Experience",
    secondLine: "Ghana.",
    description:
      "Thoughtful journeys for people who want to feel a place, not just see it.",
    location: "GHANA · COAST TO HIGHLANDS",
    image: photos.hero,
    alt: "A vivid tropical coastline in warm morning light",
    href: "#destinations",
    cta: "Find your Ghana",
  },
  {
    kicker: "UPCOMING · VOLTA REGION",
    firstLine: "Take the",
    secondLine: "high path.",
    description:
      "A guided mountain day in Liati Wote, with the Volta hills opening around you.",
    location: "MOUNT AFADJA · VOLTA REGION",
    image: photos.afadjato,
    alt: "Mount Afadja rising above Ghana’s Volta Region",
    href: "#/trips/afadjato",
    cta: "Explore the upcoming trip",
  },
  {
    kicker: "COAST & CULTURE · GHANA",
    firstLine: "Salt air",
    secondLine: "& stories.",
    description:
      "Follow Ghana’s Atlantic edge, from the shoreline to stories worth carrying home.",
    location: "CAPE COAST · GHANA",
    image: photos.ghana,
    alt: "A sunny stretch of Ghana’s coastline",
    href: "#/trips/cape-coast",
    cta: "Explore Cape Coast",
  },
];

function Arrow({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
      <path
        d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3 10h13m-5-5 5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Wordmark({ light = false, homeHref = "#top" }) {
  return (
    <a
      href={homeHref}
      aria-label="Jerryko Travel and Tour home"
      className={`wordmark ${light ? "text-sand" : "text-forest"}`}
    >
      <span className="wordmark-icon">
        <span></span>
        <span></span>
        <span></span>
      </span>
      <span>
        Jerryko Travel <i>&</i> Tour<small>GO A LITTLE FURTHER</small>
      </span>
    </a>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ "--delay": `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const links = [
    ["Destinations", "#destinations"],
    ["Experiences", "#experiences"],
    ["About", "#about"],
    ["Journal", "#journal"],
  ];
  return (
    <header className="site-header">
      <div className="header-inner">
        <Wordmark />
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8"
        >
          {links.map(([name, href]) => (
            <a className="nav-link" href={href} key={name}>
              {name}
            </a>
          ))}
        </nav>
        <a href="#plan" className="button button-dark hidden md:inline-flex">
          Plan a trip <Arrow diagonal />
        </a>
        <button
          className="mobile-toggle md:hidden"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile navigation" className="mobile-panel md:hidden">
          {links.map(([name, href]) => (
            <a key={name} href={href} onClick={close}>
              {name}
              <Arrow diagonal />
            </a>
          ))}
          <a href="#plan" onClick={close} className="button button-dark">
            Plan a trip <Arrow diagonal />
          </a>
        </nav>
      )}
    </header>
  );
}

const trips = [
  {
    slug: "cape-coast",
    category: "COAST & CULTURE",
    place: "Cape Coast, Ghana",
    days: "5 days · Small group",
    title: "Salt air & stories",
    img: photos.ghana,
    desc: "Follow the coastline from fishing villages to the forest canopy.",
    overview:
      "A slower look at Ghana’s Atlantic edge, with time for coastal stories, local food and a little green beyond the shore.",
    highlights: ["Coastal walks", "Local food & stories", "Forest time"],
    date: "Dates on request",
    bookingNote: "Tailor-made dates and pricing are confirmed before booking.",
  },
  {
    slug: "afadjato",
    category: "UPCOMING · GHANA",
    place: "Mount Afadja (Afadjato), Ghana",
    days: "Duration to be announced",
    title: "Take the high path",
    img: photos.afadjato,
    desc: "A guided mountain day in Liati Wote, with the Volta hills opening around you.",
    overview:
      "Head to Liati Wote in the Volta Region for a guided climb on Mount Afadja, widely known as Afadjato. We’re shaping this upcoming outing with local hosts; dates, transport, group size and the final route will be confirmed before registration becomes a booking.",
    highlights: [
      "Guided Mount Afadja hike",
      "Liati Wote community stop",
      "Optional Tagbo Falls, subject to the final plan",
    ],
    date: "Upcoming · date to be announced",
    bookingNote:
      "Register your interest only. No payment is taken and no place is confirmed yet.",
  },
];

function TripCard({ trip, index }) {
  return (
    <Reveal delay={index * 100}>
      <a
        href={`#/trips/${trip.slug}`}
        className="trip-card group"
        aria-label={`Explore ${trip.title} in ${trip.place}`}
      >
        <div className="trip-image-wrap">
          <img
            src={trip.img}
            alt={`${trip.place} travel scene`}
            loading="lazy"
            className="trip-image"
          />
          <span className="trip-number">0{index + 1}</span>
          <span className="trip-arrow">
            <Arrow diagonal />
          </span>
          <div className="trip-hover-copy">
            <p>{trip.desc}</p>
          </div>
        </div>
        <div className="trip-meta">
          <span>{trip.place}</span>
          <span>{trip.days}</span>
        </div>
        <h3>{trip.title}</h3>
      </a>
    </Reveal>
  );
}

function ExperienceCard({ title, number, img, color, note }) {
  return (
    <a href="#plan" className={`experience-card ${color}`}>
      <img src={img} alt="" loading="lazy" />
      <span className="experience-number">{number}</span>
      <span className="experience-label">{note}</span>
      <h3>{title}</h3>
      <span className="experience-arrow">
        <Arrow diagonal />
      </span>
    </a>
  );
}

function TripRegistrationForm({ trip }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  
  async function submitRegistration(event) {
    event.preventDefault();
    const endpoint = import.meta.env.VITE_REGISTRATION_ENDPOINT;
    if (!endpoint) {
      setStatus("Registrations are not connected yet. Please try again later.");
      return;
    }

    setSending(true);
    setStatus("");
    const form = event.currentTarget;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error("Registration could not be sent.");
      form.reset();
      setStatus("Thanks — your interest has been sent to the trip organizer.");
    } catch {
      setStatus("We couldn't send that just now. Please try again later.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="registration-form" onSubmit={submitRegistration}>
      <input
        type="hidden"
        name="trip"
        value={`${trip.title} — ${trip.place}`}
      />
      <input
        type="hidden"
        name="_subject"
        value={`Trip interest: ${trip.title}`}
      />
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label>
        Contact
        <input name="contact" autoComplete="contact" required maxLength={10} />
      </label>
      <label htmlFor="email">
        Email for trip updates
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Number of people
        <select name="travelers" defaultValue="1">
          <option value="1">1 traveler</option>
          <option value="2">2 travelers</option>
          <option value="3">3 travelers</option>
          <option value="4">4 or more</option>
        </select>
      </label>
      {/* <label className="guardian-consent">
        <input
          name="guardian_confirmation"
          type="checkbox"
          value="confirmed"
          required
        />
        <span>
          If the traveler is under 18, a parent or guardian is submitting this
          form or has approved it.
        </span>
      </label> */}
      <button className="button button-coral" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Register interest"} <Arrow diagonal />
      </button>
      <p className="registration-note" aria-live="polite">
        {status ||
          "Interest only — no payment or booking confirmation is taken here."}
      </p>
      <p className="registration-privacy">
        Share only the contact details needed for trip updates. The form sends
        them to the organizer inbox configured for this site.
      </p>
    </form>
  );
}

function TripProductPage({ trip }) {
  return (
    <main className="trip-product-page">
      <header className="trip-product-header">
        <a href="/#destinations" className="trip-back-link">
          ← All journeys
        </a>
        <Wordmark homeHref="/#top" />
      </header>
      <section className="trip-product-hero">
        <img src={trip.img} alt={`${trip.place} landscape`} />
        <div className="trip-product-shade" />
        <div className="trip-product-hero-copy">
          <p className="eyebrow">{trip.category}</p>
          <h1>{trip.title}</h1>
          <p>{trip.place}</p>
        </div>
        <span className="trip-product-index">
          JERRYKO JOURNEYS · {trip.days.toUpperCase()}
        </span>
      </section>
      {/* <ContactForm /> */}
      <div className="trip-product-layout">
        <article className="trip-product-story">
          <p className="eyebrow">THE JOURNEY</p>
          <h2>
            A little <em>closer.</em>
          </h2>
          <p className="trip-overview">{trip.overview}</p>
          <div className="trip-facts">
            <div>
              <span>WHEN</span>
              <b>{trip.date}</b>
            </div>
            <div>
              <span>HOW LONG</span>
              <b>{trip.days}</b>
            </div>
            <div>
              <span>TRIP STYLE</span>
              <b>{trip.category}</b>
            </div>
          </div>
          <h3>Good things along the way</h3>
          <ul className="trip-highlights">
            {trip.highlights.map((highlight) => (
              <li key={highlight}>
                <span>✳</span>
                {highlight}
              </li>
            ))}
          </ul>
          <div className="trip-planning-note">
            <span className="eyebrow">A NOTE BEFORE YOU GO</span>
            <p>{trip.bookingNote}</p>
          </div>
          <a href="/#destinations" className="text-link">
            Explore more journeys <Arrow />
          </a>
        </article>
        <aside className="trip-registration-card" id="registration">
          <p className="eyebrow">MAKE IT A MAYBE</p>
          <h2>
            Keep me
            <br />
            <em>in the loop.</em>
          </h2>
          <p>
            Register interest and the trip organizer can follow up with
            confirmed details.
          </p>
          <TripRegistrationForm trip={trip} />
        </aside>{" "}
      </div>
      <footer className="trip-product-footer">
        <Wordmark light homeHref="/#top" />
        <span>Good journeys start with a conversation.</span>
        <a href="/#destinations">Back to the homepage ↑</a>
      </footer>
    </main>
  );
}

function getTripSlugFromHash() {
  const match = window.location.hash.match(/^#\/trips\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : "";
}

function App() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [tripSlug, setTripSlug] = useState(getTripSlugFromHash);
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  useEffect(() => {
    const updateRoute = () => setTripSlug(getTripSlugFromHash());
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);
  useEffect(() => {
    if (
      carouselPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setInterval(() => {
      setActiveHeroIndex((index) => (index + 1) % heroSlides.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [activeHeroIndex, carouselPaused]);

  if (tripSlug) {
    const trip = trips.find((item) => item.slug === tripSlug);
    return trip ? (
      <TripProductPage trip={trip} />
    ) : (
      <main className="trip-not-found">
        <h1>We couldn’t find that journey.</h1>
        <a className="button button-dark" href="/#destinations">
          Back to all trips
        </a>
      </main>
    );
  }

  function submit(e) {
    e.preventDefault();
    setSubmitted(true);
  }
  const activeSlide = heroSlides[activeHeroIndex];
  const showNextSlide = () =>
    setActiveHeroIndex((index) => (index + 1) % heroSlides.length);
  const showPreviousSlide = () =>
    setActiveHeroIndex(
      (index) => (index - 1 + heroSlides.length) % heroSlides.length,
    );
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section
          className="hero"
          id="top"
          aria-labelledby="hero-title"
          aria-roledescription="carousel"
          aria-label="Featured journeys in Ghana"
        >
          <img
            key={activeSlide.image}
            src={activeSlide.image}
            className="hero-image hero-image-carousel"
            alt={activeSlide.alt}
            fetchPriority={activeHeroIndex === 0 ? "high" : "auto"}
          />
          <div className="hero-shade"></div>
          <div
            className="hero-content"
            key={activeHeroIndex}
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeHeroIndex + 1} of ${heroSlides.length}`}
          >
            <div className="hero-kicker">
              <span className="tiny-dot"></span> {activeSlide.kicker}
            </div>
            <h1 id="hero-title">
              <span className="hero-line">{activeSlide.firstLine}</span>
              <span className="hero-line hero-line-2">
                {activeSlide.secondLine}
              </span>
            </h1>
            <div className="hero-bottom">
              <p>{activeSlide.description}</p>
              <a href={activeSlide.href} className="button button-coral">
                {activeSlide.cta} <Arrow diagonal />
              </a>
            </div>
          </div>
          <div className="hero-side-note">
            <span>
              {String(activeHeroIndex + 1).padStart(2, "0")} /{" "}
              {String(heroSlides.length).padStart(2, "0")}
            </span>
            <span className="side-line"></span>
            <span>{activeSlide.location}</span>
          </div>
          <div className="hero-bottom-note">
            <span>MADE FOR THE WAY YOU WANDER</span>
            <span>ACCRA · GHANA</span>
          </div>
          <div
            className="hero-carousel-controls"
            aria-label="Carousel controls"
          >
            <button
              type="button"
              onClick={showPreviousSlide}
              aria-label="Previous journey"
              className="carousel-arrow carousel-arrow-prev"
            >
              <Arrow />
            </button>
            <div
              className="carousel-dots"
              aria-label="Choose a featured journey"
            >
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.kicker}
                  type="button"
                  aria-label={`Show slide ${index + 1}: ${slide.location}`}
                  aria-current={index === activeHeroIndex ? "true" : undefined}
                  className={`carousel-dot ${index === activeHeroIndex ? "is-active" : ""}`}
                  onClick={() => setActiveHeroIndex(index)}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={showNextSlide}
              aria-label="Next journey"
              className="carousel-arrow"
            >
              <Arrow />
            </button>
            <button
              type="button"
              className="carousel-pause"
              aria-pressed={carouselPaused}
              onClick={() => setCarouselPaused((paused) => !paused)}
            >
              {carouselPaused ? "PLAY" : "PAUSE"}
            </button>
          </div>
        </section>
        <section className="intro-section">
          <div className="intro-mark">
            <span>✳</span> NOT JUST A PLACE
            <br />A WAY TO FEEL
          </div>
          <Reveal className="intro-copy">
            <p className="eyebrow">THE ART OF GOING FURTHER</p>
            <h2>
              Less checklist.
              <br />
              <em>More goosebumps.</em>
            </h2>
            <p className="intro-text">
              We organize trips that bring you closer to nature, the people, and
              everyday magic that makes a place unforgettable.
            </p>
            <a className="text-link" href="#about">
              A little about us <Arrow />
            </a>
          </Reveal>
          <div className="intro-stamp" aria-hidden="true">
            <span>
              TAKE THE
              <br />
              SCENIC ROUTE
            </span>
            <b>↗</b>
          </div>
        </section>
        <section id="destinations" className="destinations-section">
          <div className="section-heading">
            <Reveal>
              <p className="eyebrow">GO WHERE YOU FEEL</p>
              <h2>
                Somewhere <em>good</em>
                <br />
                is calling.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="heading-aside">
                A few ways in. A thousand little moments to bring home.
              </p>
              <a className="text-link" href="#plan">
                See all journeys <Arrow />
              </a>
            </Reveal>
          </div>
          <a href="#/trips/afadjato" className="upcoming-trip-banner">
            <img
              src={photos.afadjato}
              alt="Mount Afadja rising above Ghana’s Volta Region"
              loading="lazy"
            />
            <span className="upcoming-trip-shade" />
            <span className="upcoming-trip-copy">
              <span className="eyebrow">UP NEXT · DATE TO BE ANNOUNCED</span>
              <strong>Take the high path.</strong>
              <span>Mount Afadja · Liati Wote, Volta Region</span>
              <span className="upcoming-trip-link">
                Explore the trip <Arrow diagonal />
              </span>
            </span>
            <span className="upcoming-trip-stamp">
              UPCOMING
              <br />
              GHANA
            </span>
          </a>
          <div className="trip-grid">
            {trips
              .filter((trip) => trip.slug !== "afadjato")
              .map((trip, i) => (
                <TripCard key={trip.title} trip={trip} index={i} />
              ))}
          </div>
          <div className="destination-foot">
            <span>HANDPICKED, NEVER OFF THE SHELF</span>
            <a href="#plan">
              Tell us what you’re dreaming of <Arrow />
            </a>
          </div>
        </section>
        <section id="about" className="about-section">
          <div className="about-image">
            <img
              src={photos.guide}
              alt="Traveler looking out over a scenic mountain landscape"
              loading="lazy"
            />
            <div className="image-caption">
              THE BEST MOMENTS
              <br />
              DON'T NEED A PIN.
            </div>
            <span className="about-star" aria-hidden="true">
              ✳
            </span>
          </div>
          <div className="about-copy">
            <p className="eyebrow">GOOD TRAVEL IS PERSONAL</p>
            <h2>
              Made with care.
              <br />
              <em>Led by locals.</em>
            </h2>
            <p>
              We believe the best journeys leave room for the unexpected. Our
              local hosts open the right doors; our planners sweat the small
              stuff. You get to be there for it.
            </p>
            <div className="values-list">
              <div>
                <span>01</span>
                <b>Thoughtful by design</b>
                <small>Every detail earns its place.</small>
              </div>
              <div>
                <span>02</span>
                <b>Local, all the way</b>
                <small>People who know the back roads.</small>
              </div>
              <div>
                <span>03</span>
                <b>Yours from day one</b>
                <small>Made around your kind of curious.</small>
              </div>
            </div>
            <a href="#plan" className="button button-dark">
              How we travel <Arrow diagonal />
            </a>
          </div>
        </section>
        <section id="experiences" className="experiences-section">
          <div className="section-heading exp-heading">
            <Reveal>
              <p className="eyebrow">FOLLOW YOUR CURIOSITY</p>
              <h2>
                Travel in your
                <br />
                <em>own frequency.</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="heading-aside">
                A little more of what moves you. A little less of what doesn’t.
              </p>
            </Reveal>
          </div>
          <div className="experience-grid">
            <Reveal>
              <ExperienceCard
                title="Culture, up close"
                number="01"
                note="MEET THE MAKERS"
                img={photos.culture}
                color="ex-coral"
              />
            </Reveal>
            <Reveal delay={90}>
              <ExperienceCard
                title="Wild at heart"
                number="02"
                note="FIND YOUR OUTSIDE"
                img={photos.nature}
                color="ex-aqua"
              />
            </Reveal>
            <Reveal delay={180}>
              <ExperienceCard
                title="A table for two"
                number="03"
                note="TASTE THE PLACE"
                img={photos.food}
                color="ex-sand"
              />
            </Reveal>
            <Reveal delay={270}>
              <ExperienceCard
                title="The art of doing less"
                number="04"
                note="LET THE DAY UNFOLD"
                img={photos.rest}
                color="ex-moss"
              />
            </Reveal>
          </div>
        </section>
        <VideoFeature autoPlay looped src={travelFilm} poster={photos.hero} />
        <section className="quote-section">
          <div className="quote-decoration" aria-hidden="true">
            “
          </div>
          <Reveal className="quote-inner">
            <p className="eyebrow">A NOTE FROM THE ROAD</p>
            <blockquote>
              “We came home with sandy shoes, full hearts, and a whole new group
              chat.”
            </blockquote>
            <div className="quote-by">
              <span className="quote-avatar">A</span>
              <span>
                <b>Amara & Kojo</b>
                <small>GUESTS IN GHANA · PLACEHOLDER TESTIMONIAL</small>
              </span>
            </div>
          </Reveal>
          <div className="trust-row">
            <span>
              SMALL GROUPS
              <br />
              <b>UP TO 10</b>
            </span>
            <span>
              LOCAL HOSTS
              <br />
              <b>ON THE GROUND</b>
            </span>
            <span>
              YOUR PACE
              <br />
              <b>ALWAYS</b>
            </span>
            <span className="demo-note">
              Trust signals shown as brand principles; no ratings or statistics
              claimed.
            </span>
          </div>
        </section>
        <section id="journal" className="journal-section">
          <div className="section-heading">
            <Reveal>
              <p className="eyebrow">FIELD NOTES & OTHER THINGS</p>
              <h2>
                A good story
                <br />
                <em>travels.</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <a className="text-link journal-all" href="#journal">
                More from the journal <Arrow />
              </a>
            </Reveal>
          </div>
          <div className="journal-grid">
            {[
              {
                img: photos.journal1,
                tag: "SLOW TRAVEL",
                title: "The loveliest thing about getting lost",
                time: "6 MIN READ",
              },
              {
                img: photos.journal2,
                tag: "GOOD TO KNOW",
                title: "A better way to meet somewhere new",
                time: "4 MIN READ",
              },
              {
                img: photos.journal3,
                tag: "CITY NOTES",
                title: "London, before the city wakes up",
                time: "7 MIN READ",
              },
            ].map((story, i) => (
              <Reveal key={story.title} delay={i * 90}>
                <a href="#plan" className="journal-card">
                  <div className="journal-img">
                    <img src={story.img} alt="" loading="lazy" />
                    <span>
                      <Arrow diagonal />
                    </span>
                  </div>
                  <p className="eyebrow">
                    {story.tag} <i>·</i> {story.time}
                  </p>
                  <h3>{story.title}</h3>
                </a>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="plan" className="final-cta">
          <div className="cta-orbit" aria-hidden="true">
            <span>✳</span>
            <small>
              YOUR NEXT
              <br />
              CHAPTER
            </small>
          </div>
          <p className="eyebrow">LET'S MAKE A LITTLE SPACE FOR WONDER</p>
          <h2>
            Where have you
            <br />
            <em>been dreaming of?</em>
          </h2>
          <p>Tell us what you love. We’ll help with the where, when and how.</p>
          <a
            href="mailto:hello@example.com?subject=Let's%20plan%20a%20trip"
            className="button button-coral"
          >
            Start a conversation <Arrow diagonal />
          </a>
          <span className="placeholder-note">
            Demo contact link · hello@example.com
          </span>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-main">
          <div>
            <Wordmark light />
            <p className="footer-blurb">
              The long way round often
              <br />
              leads somewhere wonderful.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <p className="eyebrow">FIND YOUR WAY</p>
              <a href="#destinations">Destinations</a>
              <a href="#experiences">Experiences</a>
              <a href="#about">Our approach</a>
              <a href="#journal">Journal</a>
            </div>
            <div>
              <p className="eyebrow">SAY HELLO</p>
              <a href="mailto:hello@example.com">hello@example.com</a>
              <a href="#plan">Instagram ↗</a>
              <a href="#plan">Pinterest ↗</a>
              <small>Contact details shown for demo purposes.</small>
            </div>
          </div>
          <div className="newsletter">
            <p className="eyebrow">POSTCARDS, OCCASIONALLY</p>
            <p>
              Notes from somewhere lovely.
              <br />
              No noise, promise.
            </p>
            <form onSubmit={submit}>
              <label className="sr-only" htmlFor="email">
                Your email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Sign up for postcards">
                <Arrow />
              </button>
            </form>
            <p className="newsletter-status" aria-live="polite">
              {submitted
                ? "Thanks — this demo signup is ready to connect."
                : "Demo signup · no email will be sent."}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} JERRYKO TRAVEL &amp; TOUR</span>
          <span>MADE FOR THE WAY YOU WANDER</span>
          <a href="#top">BACK TO THE TOP ↑</a>
        </div>
      </footer>
    </>
  );
}

/*   Ghana ATV
  Ghana Food
  Ghana Jollof 
  Nature
  Beach
  National Theater 
  Kwame Nkrumah Museum 
  Kakum 
  Aburi 
  Elmina 
  Waterfall
  Mountain
  Safari
 */

createRoot(document.getElementById("root")).render(<App />);
