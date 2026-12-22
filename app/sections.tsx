import { Cube, Emblem, Landscape, type Section } from "./art";

export function PageHero({section, label, title, lead, children}: {
  section: Section;
  label: string;
  title: React.ReactNode;
  lead: string;
  children: React.ReactNode;
}) {
  return <section className={`hero compact hero-${section}`}>
    <Landscape/>
    <div className="ornament"><Emblem section={section}/></div>
    <p className="label">{label}</p>
    <h1>{title}</h1>
    <p className="lead">{lead}</p>
    <div className="actions">{children}</div>
  </section>;
}

export function Closing({title, body, action="Partner with us", href="/contact#enquiry"}: {
  title: React.ReactNode;
  body: string;
  action?: string;
  href?: string;
}) {
  return <section id="contact" className="contact text-center">
    <div className="ornament"><Cube/></div>
    <h2>{title}</h2>
    <p>{body}</p>
    <a className="button dark" href={href}>{action} <span>↗</span></a>
    <div className="mt-5 text-sm"><a className="hover:underline" href="mailto:hello@infinitica.com">hello@infinitica.com</a></div>
  </section>;
}
