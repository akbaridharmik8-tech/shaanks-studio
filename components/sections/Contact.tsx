"use client";

import { useEffect, useState } from "react";
import { services, site, waLink } from "@/lib/site";
import { MaskLines, Reveal, SectionLabel } from "@/components/ui/Reveal";
import { useProjectBrief } from "@/components/ui/ProjectBrief";
import { ArrowUpRightIcon, CheckIcon, EnvelopeSimpleIcon, WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";

const budgets = ["Undecided", "Under ₹50,000", "₹50,000 – ₹2 lakh", "₹2 lakh – ₹5 lakh", "₹5 lakh+"];
const intro = "Hi Shaanks Studio, I’d like to discuss a project for my jewellery brand.";

function Field({ label, id, ...rest }: { label: string; id: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="brief-field">
      <span>{label}</span>
      <input name={id} id={id} {...rest} />
    </label>
  );
}

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const { selected, setSelected } = useProjectBrief();
  const [channel, setChannel] = useState<"email" | "whatsapp" | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [error, setError] = useState("");

  return (
    <section id="contact" className="section relative border-t border-line-light text-ink">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel no="05">Start a project</SectionLabel>
          <Heading className="display display-xl mt-6">
            <MaskLines lines={["Tell us about", <>your <em>brand.</em></>]} />
          </Heading>
          <Reveal>
            <p className="mt-6 max-w-[24rem] text-lg leading-snug text-taupe">
              Share your plans for a campaign, a website or a photoshoot. We’ll use your brief to discuss scope, timing and a quote.
            </p>
            <dl className="mt-10 grid gap-6 text-base sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="label text-taupe">WhatsApp</dt>
                <dd className="mt-2">
                  <a className="inline-flex items-center gap-2 hover:underline" href={waLink(intro)} target="_blank" rel="noopener">
                    {site.phone} <ArrowUpRightIcon aria-hidden />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-taupe">Email</dt>
                <dd className="mt-2">
                  <a className="inline-flex items-center gap-2 hover:underline" href={`mailto:${site.email}`}>
                    {site.email} <ArrowUpRightIcon aria-hidden />
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7 xl:col-span-6 xl:col-start-7" delay={0.1}>
          <form method="post" className="brief-form" onInput={() => { setError(""); setChannel(null); }}
            onSubmit={event => {
              event.preventDefault();
              const form = event.currentTarget;
              const data = new FormData(form);
              const value = (key: string) => String(data.get(key) || "").trim();
              const name = value("name");
              const phone = value("phone");
              if (!name) {
                setError("Please enter your name.");
                form.querySelector<HTMLInputElement>("#name")?.focus();
                return;
              }
              if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")))) {
                setError("Please check the mobile number or leave it blank.");
                form.querySelector<HTMLInputElement>("#phone")?.focus();
                return;
              }

              const request = services.filter(s => selected.includes(s.no)).map(s => s.title).join(", ");
              const brief = [
                intro,
                `Name: ${name}`,
                value("brand") && `Brand: ${value("brand")}`,
                phone && `Phone: ${phone}`,
                `Services: ${request || "I’d like help choosing services"}`,
                `Budget: ${value("budget")}`,
                value("message") && `Project: ${value("message")}`,
              ].filter(Boolean).join("\n");
              const email = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email";
              setError("");
              setChannel(email ? "email" : "whatsapp");
              if (email) {
                const subject = encodeURIComponent(`Project enquiry from ${value("brand") || name}`);
                window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(brief)}`;
              } else {
                window.open(waLink(brief), "_blank", "noopener,noreferrer");
              }
            }}>
            <fieldset>
              <legend>Which services do you need?</legend>
              <div className="brief-options">
                {services.map(service => (
                  <label key={service.no}>
                    <input className="sr-only" type="checkbox" name="service" value={service.title}
                      checked={selected.includes(service.no)}
                      onChange={e => {
                        const checked = e.target.checked;
                        setSelected(items => checked ? [...items, service.no] : items.filter(i => i !== service.no));
                      }} />
                    <CheckIcon aria-hidden />{service.short}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-sm text-taupe">Choose one or more, or skip this step if you’re unsure.</p>
            </fieldset>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="name" label="Your name (required)" placeholder="Full name" maxLength={80} autoComplete="name" required />
              <Field id="brand" label="Brand or store" placeholder="Business name" maxLength={100} autoComplete="organization" />
              <Field id="phone" label="Mobile (optional)" placeholder="Contact number" maxLength={22} type="tel" autoComplete="tel" />
              <label className="brief-field"><span>Estimated budget</span>
                <select name="budget" id="budget">{budgets.map(b => <option key={b}>{b}</option>)}</select>
              </label>
            </div>
            <label className="brief-field">
              <span>Project details</span>
              <textarea id="message" name="message" rows={3} maxLength={800} placeholder="What are you launching, and when? Add a link to your website or Instagram if you have one." />
            </label>
            <div>
              <div className="brief-actions">
                <button disabled={!ready} type="submit" className="btn btn-primary" value="whatsapp"><WhatsappLogoIcon size={20} aria-hidden />Draft in WhatsApp</button>
                <button disabled={!ready} type="submit" className="btn btn-secondary" value="email"><EnvelopeSimpleIcon size={20} aria-hidden />Draft email</button>
              </div>
              {error ? <p role="alert" className="mt-3 text-sm text-red-800">{error}</p> :
                <p role="status" className="mt-3 text-sm text-taupe">
                  {channel ? `Review the draft in ${channel === "email" ? "your email app" : "WhatsApp"} and press Send to finish.` : "You can review your message in WhatsApp or email before sending it."}
                </p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
