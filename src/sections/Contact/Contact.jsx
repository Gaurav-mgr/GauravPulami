import { useState, useRef } from "react";
import gsap from "gsap";
import { Mail, ArrowUpRight, Send, Check } from "lucide-react";
import { prefersReduced } from "../../lib/utils";
import { PROFILE } from "../../data/profile";
import { GitHubIcon, LinkedInIcon } from "../../components/ui/icons";
import { Fireflies } from "../../components/effects/Fireflies";
import { WaterRipple } from "../../components/effects/WaterRipple";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { BTN_PRIMARY } from "../../components/ui/buttons";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
    setSent(false);
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Please tell me your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) er.message = "A few more words, please (10+ characters).";
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) {
      if (!prefersReduced() && formRef.current) {
        gsap.fromTo(
          formRef.current,
          { x: -8 },
          { x: 8, duration: 0.07, repeat: 5, yoyo: true, ease: "power1.inOut", clearProps: "x" }
        );
      }
      return;
    }

    const subject = encodeURIComponent(`Creative Developer enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  const fieldClass = (hasError) =>
    `w-full rounded-xl border-b bg-transparent px-4 py-3 text-sm text-[color:var(--fg)] outline-none transition-colors placeholder:text-[color:color-mix(in_srgb,var(--mut)_70%,transparent)] focus:border-[color-mix(in_srgb,var(--acc)_70%,transparent)] ${hasError ? "border-red-400" : "border-[var(--line2)]"
    }`;

  const links = [
    { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, ext: false },
    { icon: GitHubIcon, label: "GitHub", value: "Gaurav-mgr", href: PROFILE.github, ext: true },
    { icon: LinkedInIcon, label: "LinkedIn", value: "Connect with me", href: PROFILE.linkedin, ext: true },
  ];

  return (
    <section id="contact" className="gp-dark relative isolate scroll-mt-16 overflow-hidden bg-[var(--bg)] py-24 sm:py-32">
      <Fireflies />
      <WaterRipple />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="06 / Contact" title="Let's work together.">
          <span className="text-[var(--mut)]">Looking for a creative and passionate Developer ? Send a message and I&apos;ll get back to you.</span>
        </SectionHeading>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-stagger className="space-y-5">
            {links.map(({ icon: Icon, label, value, href, ext }) => (
              <a
                key={label}
                data-no-ripple
                href={href}
                {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex items-center gap-4 rounded-2xl border-b border-[var(--line)] shadow-xl p-5 transition-colors "
              >
                <span className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line2)] text-[color:var(--acc-t)]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs uppercase tracking-widest text-[color:var(--mut)]">
                    {label}
                  </span>
                  <span className="block truncate font-display text-lg font-medium">{value}</span>
                </span>
                <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>

          <div data-reveal>
            <form
              ref={formRef}
              data-no-ripple
              onSubmit={onSubmit}
              noValidate
              className="space-y-5 rounded-2xl shadow-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block font-mono text-xs font-medium uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="e.g. Ram Thapa"
                    className={fieldClass(errors.name)}
                  />
                  {errors.name && <p className="mt-1.5 text-xs font-medium text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block font-mono text-xs font-medium uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="e.g. ram1243@gmail.com"
                    className={fieldClass(errors.email)}
                  />
                  {errors.email && <p className="mt-1.5 text-xs font-medium text-red-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-mono text-xs font-medium uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Ask me about the query..."
                  className={`${fieldClass(errors.message)} resize-none`}
                />
                {errors.message && <p className="mt-1.5 text-xs font-medium text-red-400">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className={BTN_PRIMARY}>
                  Send message <Send className="h-4 w-4" />
                </button>
                {sent && (
                  <p className="inline-flex items-center gap-2 text-sm font-medium" role="status">
                    <Check className="h-4 w-4 text-[color:var(--acc-t)]" /> Opening your email app...
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
