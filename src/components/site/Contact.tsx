import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "./SectionHeading";
import { CATEGORIES } from "@/lib/categories";
import {
  ADDRESS_LINES,
  EMAIL,
  MAP_EMBED_URL,
  MAP_LINK_URL,
  OPENING_HOURS,
  PHONES,
  formatTime,
} from "@/lib/site";

const inputCls =
  "w-full border-b border-border bg-transparent py-3 text-[14px] font-light text-navy outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";

export function Contact({ defaultCategory = "" }: { defaultCategory?: string }) {
  const [sending, setSending] = useState(false);

  // Submissions go to Netlify Forms, which emails them to the address set in the
  // Netlify dashboard. The form is registered by the static blueprint in public/__forms.html.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("form-name", "enquiry");
    data.set("page", window.location.pathname);
    setSending(true);
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
      form.reset();
      toast.success("Thank you — your enquiry has been sent. Our team will get in touch shortly.");
    } catch {
      toast.error(
        `Sorry, your enquiry couldn't be sent. Please call or WhatsApp us on ${PHONES[0].display}.`,
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <SectionHeading
          eyebrow="Enquiry"
          title="Let's Make Your Space Beautiful"
          subtitle="Have a product question or looking for something specific? Get in touch with our team."
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div data-reveal className="reveal space-y-8">
            <Detail Icon={Phone} label="Phone / WhatsApp">
              {PHONES.map((p) => (
                <a key={p.e164} href={`tel:${p.e164}`} className="block transition-colors hover:text-primary">
                  {p.display}
                </a>
              ))}
            </Detail>
            <Detail Icon={Mail} label="Email">
              <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-primary">
                {EMAIL}
              </a>
            </Detail>
            <Detail Icon={MapPin} label="Showroom">
              {ADDRESS_LINES}
              <a
                href={MAP_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow mt-2 flex w-fit"
              >
                Get Directions <span data-arrow>→</span>
              </a>
            </Detail>
            {OPENING_HOURS.length > 0 && (
              <Detail Icon={Clock} label="Opening Hours">
                <dl className="grid grid-cols-[auto_1fr] gap-x-6">
                  {OPENING_HOURS.map((h) => (
                    <div key={h.label} className="contents">
                      <dt>{h.label}</dt>
                      <dd>
                        {h.opens && h.closes ? `${formatTime(h.opens)} – ${formatTime(h.closes)}` : "Closed"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Detail>
            )}
            <div className="media-zoom overflow-hidden border border-border">
              <iframe
                title="Vrundavan Home Decor on Google Maps"
                src={MAP_EMBED_URL}
                className="h-[260px] w-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          <form data-reveal className="reveal" name="enquiry" onSubmit={onSubmit}>
            {/* Honeypot: hidden from people; bots that fill it are dropped by Netlify */}
            <p className="hidden" aria-hidden="true">
              <label>
                Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Name
                </label>
                <input id="name" name="name" required placeholder="Your full name" className={inputCls} />
              </div>
              <div>
                <label htmlFor="phone" className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Phone
                </label>
                <input id="phone" name="phone" required placeholder="Contact number" className={inputCls} />
              </div>
              <div>
                <label htmlFor="email" className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Email
                </label>
                <input id="email" name="email" type="email" required placeholder="you@email.com" className={inputCls} />
              </div>
              <div>
                <label htmlFor="category" className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Product / Category
                </label>
                <select id="category" name="category" defaultValue={defaultCategory} className={inputCls}>
                  <option value="" disabled>
                    Select a category
                  </option>
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us what you're looking for"
                  className={`${inputCls} resize-none`}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={sending}
              className="mt-10 inline-flex items-center gap-2.5 bg-primary px-9 py-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-navy disabled:opacity-70"
            >
              {sending ? "Sending…" : "Send Enquiry"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Detail({
  Icon,
  label,
  children,
}: {
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand" strokeWidth={1.3} />
      <div>
        <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
        <div className="mt-1.5 whitespace-pre-line text-[14px] font-light leading-[1.8] text-navy">{children}</div>
      </div>
    </div>
  );
}
