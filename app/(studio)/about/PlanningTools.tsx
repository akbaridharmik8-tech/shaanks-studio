"use client";

import { useState } from "react";
import { ArrowUpRightIcon, CopyIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import s from "./about.module.css";

const example = "We’re launching 12 pairs of earrings in October. We need catalogue photos and a page for showroom bookings. We have a logo and product list. Can you suggest a shot list, timing and an itemised quote?";

export function BriefExample() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(example);
      setMessage("Example copied. Replace the details with your own.");
    } catch {
      setMessage("Select the example text to copy it manually.");
    }
  }

  return (
    <div className={s.brief}>
      <div>
        <h3 className="display">A first message you can adapt</h3>
        <p>{example}</p>
      </div>
      <div>
        <button type="button" className="btn btn-secondary" onClick={copy}><CopyIcon aria-hidden />Copy example</button>
        <a className={s.link} href="/contact">Open the guided brief<ArrowUpRightIcon aria-hidden /></a>
        <span role="status">{message}</span>
      </div>
    </div>
  );
}

export function ShotPlanner() {
  const [pieces, setPieces] = useState("12");
  const [angles, setAngles] = useState("3");
  const count = Number(pieces);
  const valid = Number.isInteger(count) && count >= 1 && count <= 9999;
  return (
    <div className={s.planner}>
      <h3 className="display">How many photos?</h3>
      <p>Count a pair or a set as one item if you photograph it together.</p>
      <div className={s.math}>
        <label>Items
          <input type="number" inputMode="numeric" value={pieces} min="1" max="9999" step="1"
            aria-invalid={!valid} aria-describedby="shot-count" onChange={e => setPieces(e.target.value)} />
        </label>
        <span aria-hidden>×</span>
        <label>Views per item
          <select value={angles} onChange={e => setAngles(e.target.value)}>
            {[1,2,3,4,5,6].map(n => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <output id="shot-count" aria-live="polite">{valid ? <><strong>{count * Number(angles)}</strong> catalogue {count * Number(angles) === 1 ? "photo" : "photos"}</> : "Enter a whole number from 1 to 9,999."}</output>
      <p>For example, 12 pairs with front, side and on-ear views need 36 photos. Count group shots, campaign portraits and extra crops separately.</p>
    </div>
  );
}

type StepProps = { index: number; title: string; client: string; studio: string };

export function WorkflowStep({ index, title, client, studio }: StepProps) {
  const [expanded, setExpanded] = useState(index === 0);
  const id = "workflow-step-" + index;
  return (
    <li>
      <span className="label">0{index + 1}</span>
      <div>
        <h3 className="display">
          <span>{title}</span>
          <button type="button" aria-expanded={expanded} aria-controls={id}
            onClick={() => setExpanded(!expanded)}>
            {title}<PlusIcon aria-hidden />
          </button>
        </h3>
        <div id={id}>
          <p><strong>You</strong> {client}</p>
          <p><strong>Studio</strong> {studio}</p>
        </div>
      </div>
    </li>
  );
}
