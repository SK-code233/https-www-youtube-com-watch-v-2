import React from "react";

export default function Wordmark({ light = false, homeHref = "#top" }) {
  return (
    <a href={homeHref} aria-label="Jerryko Travel and Tour home" className={`wordmark ${light ? "text-sand" : "text-forest"}`}>
      <span className="wordmark-icon" aria-hidden="true"><span /><span /><span /></span>
      <span>Jerryko Travel <i>&</i> Tour<small>GO A LITTLE FURTHER</small></span>
    </a>
  );
}
