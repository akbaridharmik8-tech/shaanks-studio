"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, CopyIcon, EnvelopeSimpleIcon, WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { useLenis } from "lenis/react";
import { services, site, waLink } from "@/lib/site";
import { budgets, emailDraft, intro, validPhone } from "@/lib/enquiry";
import { images } from "@/lib/images";
import styles from "./enquiry.module.css";

const steps = ["Services", "Details", "Review"];
const options = {
  marketing: {
    image: images.portfolio[1].src,
    question: "Which channels are you interested in?",
    choices: ["Meta ads", "Google Ads", "Social content", "Reels"],
    label: "Target audience", hint: "e.g. Brides in Ahmedabad",
  },
  websites: {
    image: "/images/studies/tide-preview.webp",
    question: "What should customers be able to do?",
    choices: ["Browse a catalogue", "Shop online", "Book a visit", "Enquire on WhatsApp"],
    label: "Website scope", hint: "e.g. Redesign an existing store with 80 products",
  },
  photoshoots: {
    image: "/images/carousel/01-400.avif",
    question: "Which images do you need?",
    choices: ["Product shots", "On-model", "Campaign portraits", "Short videos"],
    label: "Collection size and shoot location", hint: "e.g. 12 bridal sets in Surat",
  },
};

const fields = [
  ["name", "Your name", "Full name", "text", "name"],
  ["brand", "Brand or store", "Business name", "text", "organization"],
  ["email", "Email", "you@example.com", "email", "email"],
  ["phone", "Mobile", "Include country code", "tel", "tel"],
  ["profile", "Website or Instagram", "Website link or @handle", "text", "off"],
  ["city", "City", "Where are you based?", "text", "address-level2"],
];

const timelines = ["Flexible", "Within a month", "1–3 months", "3–6 months", "More than 6 months"];

function prepare(data: FormData) {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const chosen = data.getAll("service");
  const lines = [
    intro, "",
    ...fields.filter(([key]) => value(key)).map(([key, label]) => label + ": " + value(key)),
    "",
    "Goal: " + (value("goal") || "I’d like help defining the goal"),
    ...services.filter(service => chosen.includes(service.slug)).flatMap(({ slug, title }) => {
      const scope = options[slug as keyof typeof options];
      const needs = data.getAll(slug).join(", ");
      return [
        title + (needs ? ": " + needs : ""),
        ...(value(slug + "Notes") ? [scope.label + ": " + value(slug + "Notes")] : []),
      ];
    }),
    ...(!chosen.length ? ["Services: I’d like a recommendation"] : []),
    "Timeline: " + value("timeline"),
    "Budget: " + value("budget"),
    ...(value("message") ? ["", value("message")] : []),
  ];
  return { sender: value("brand") || value("name"), text: lines.join("\n") };
}

export default function ProjectEnquiry() {
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<string[]>([]);
  const [draft, setDraft] = useState({ sender: "", text: "" });
  const [status, setStatus] = useState("");
  const panel = useRef<HTMLFormElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    if (slug && services.some(s => s.slug === slug)) setChosen([slug]);
  }, []);

  function go(next: number) {
    setStatus("");
    setStep(next);
    requestAnimationFrame(() => {
      const form = panel.current!;
      form.querySelector<HTMLElement>("div:not([hidden]) > h2")?.focus({ preventScroll: true });
      const y = Math.max(0, window.scrollY + form.getBoundingClientRect().top - 96);
      if (lenis) lenis.scrollTo(y, { immediate: true });
      else window.scrollTo(0, y);
    });
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 2) return;
    if (step === 1) {
      const form = event.currentTarget;
      const name = form.elements.namedItem("name") as HTMLInputElement;
      const phone = form.elements.namedItem("phone") as HTMLInputElement;
      name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
      phone.setCustomValidity(phone.value.trim() && !validPhone(phone.value.trim()) ? "Enter a valid mobile number or leave it blank." : "");
      if (!form.reportValidity()) return;
      setDraft(prepare(new FormData(form)));
    }
    go(step + 1);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.text);
      setStatus("Brief copied.");
    } catch {
      setStatus("Select the text above to copy your brief manually.");
    }
  }

  return (
    <section className={styles.page} aria-labelledby="project-title">
      <div className={styles.cover}>
        <Image src="/images/carousel/07-960.avif" alt={images.carousel[6].alt} fill sizes="(max-width: 900px) 100vw, 42vw" loading="eager" fetchPriority="high" />
        <div>
          <h1 id="project-title" className="display">Start a <em>project.</em></h1>
          <p>Tell us about your collection. We’ll use your brief to plan the work, discuss timing and prepare a quote.</p>
          <div className={styles.links}>
            <a href={waLink(intro)} target="_blank" rel="noopener"><WhatsappLogoIcon aria-hidden />{site.phone}<ArrowUpRightIcon aria-hidden /></a>
            <a href={`mailto:${site.email}`}><EnvelopeSimpleIcon aria-hidden />{site.email}<ArrowUpRightIcon aria-hidden /></a>
          </div>
        </div>
      </div>
      <form className={styles.form} ref={panel} method="post" noValidate onSubmit={advance}
        onInput={e => { if (e.target instanceof HTMLInputElement) e.target.setCustomValidity(""); }}>
        <ol className={styles.steps} aria-label="Project brief">
          {steps.map((label, i) => (
            <li key={label} aria-current={step === i ? "step" : undefined}>
              <button type="button" disabled={i >= step} onClick={() => go(i)}>
                <span>{i < step ? <CheckIcon aria-hidden /> : "0" + (i + 1)}</span>{label}
              </button>
            </li>
          ))}
        </ol>
        <div hidden={step !== 0} className={styles.panel}>
          <h2 className="display" tabIndex={-1}>What do you <em>need?</em></h2>
          <p>Select any services that fit. If you’re unsure, skip ahead and we’ll help you choose.</p>
          <div className={styles.services}>
            {services.map(({ slug, short }) => (
              <label key={slug}>
                <input className="sr-only" name="service" type="checkbox" value={slug} checked={chosen.includes(slug)}
                  onChange={() => setChosen(list => list.includes(slug) ? list.filter(s => s !== slug) : [...list, slug])} />
                <Image src={options[slug as keyof typeof options].image} alt="" width={360} height={320} />
                <span><CheckIcon aria-hidden weight="bold" /></span>
                <strong>{short}</strong>
              </label>
            ))}
          </div>
          {services.map(({slug, short}) => {
            const scope = options[slug as keyof typeof options];
            const active = chosen.includes(slug);
            return <fieldset key={slug} hidden={!active} disabled={!active} className={styles.scope}>
              <legend className="label">{short}</legend>
              <p>{scope.question}</p>
              <div className={styles.options}>
                {scope.choices.map(choice => <label key={choice}>
                  <input className="sr-only" type="checkbox" name={slug} value={choice} />
                  <CheckIcon aria-hidden />{choice}
                </label>)}
              </div>
              <label className="brief-field"><span>{scope.label}</span>
                <input type="text" name={slug+"Notes"} maxLength={90} placeholder={scope.hint} />
              </label>
            </fieldset>;
          })}
          <label className="brief-field"><span>Main goal</span>
            <select name="goal">
              <option value="">Help me decide</option>
              <option>Launch a collection</option>
              <option>Increase online sales</option>
              <option>Book more showroom visits</option>
              <option>Build brand awareness</option>
              <option>Refresh my catalogue</option>
            </select>
          </label>
        </div>
        <div hidden={step !== 1} className={styles.panel}>
          <h2 className="display" tabIndex={-1}>Your <em>brief.</em></h2>
          <p>Only your name is required. Add any dates, references or constraints that will help us plan.</p>
          <div className={styles.fields}>
            {fields.map(([name, label, placeholder, type, autoComplete]) => (
              <label key={name} className="brief-field"><span>{label}{name === "name" && " (required)"}</span>
                <input name={name} type={type} autoComplete={autoComplete} required={name === "name"}
                  maxLength={name === "phone" ? 22 : 120} placeholder={placeholder} />
              </label>
            ))}
            <label className="brief-field"><span>Target launch</span>
              <select name="timeline">{timelines.map(t => <option key={t}>{t}</option>)}</select>
            </label>
            <label className="brief-field"><span>Estimated budget</span>
              <select name="budget">{budgets.map(b => <option key={b}>{b}</option>)}</select>
            </label>
          </div>
          <label className="brief-field"><span>Project notes</span>
            <textarea name="message" rows={3} maxLength={600} placeholder="What are you launching? Include a deadline or a link to a reference you like." />
          </label>
        </div>
        <div hidden={step !== 2} className={styles.panel}>
          <h2 className="display" tabIndex={-1}>Review your <em>brief.</em></h2>
          <p>Check your details, then open a draft below. We’ll receive your brief when you press Send in WhatsApp or your email app.</p>
          <div className={styles.summary}>{draft.text}</div>
          <div className={styles.send}>
            <a className="btn btn-primary" href={waLink(draft.text)} target="_blank" rel="noopener noreferrer"><WhatsappLogoIcon size={19} aria-hidden />Draft in WhatsApp</a>
            <a className="btn btn-secondary" href={emailDraft(draft.sender, draft.text)}><EnvelopeSimpleIcon size={19} aria-hidden />Draft email</a>
          </div>
        </div>
        <div className={styles.actions}>
          {step > 0 && <button type="button" onClick={() => go(step - 1)}><ArrowLeftIcon aria-hidden />Back</button>}
          {step < 2 ? <button className="btn btn-primary" type="submit">{step === 0 ? "Continue" : "Review brief"}<ArrowRightIcon aria-hidden /></button>
            : <button type="button" onClick={copy}><CopyIcon aria-hidden />Copy brief</button>}
        </div>
        <p role="status">{status}</p>
        <a className={styles.privacy} href="/privacy">Enquiry privacy</a>
      </form>
      <noscript><p className="p-6">Use the WhatsApp or email link above to send us your project details.</p></noscript>
    </section>
  );
}
