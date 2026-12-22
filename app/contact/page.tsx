import { connection } from "next/server";
import Header from "../header";
import Footer from "../footer";
import { Landscape, Figure } from "../art";
import { Convergence, Skyline } from "./illustrations";
import { interests } from "./interests";
import Enquiry from "./form";
import "./partner.css";

import { pageMetadata } from "../site";
import { StructuredData } from "../structured-data";

export const metadata = pageMetadata("/contact");

const partnerships = [
  ["Research partnerships","Study a shared question, design experiments and compare findings with our team."],
  ["Technology partnerships","Bring your technology or infrastructure together with our AI engineering expertise."],
  ["Strategic partnerships","Work together over the long term to bring AI research into new industries and communities."],
];
const offices = [
  ["Registered office","Salem","No. 3/55, Christ Home, Kattur, Sarkar Kollapatti, Salem – 636030, Tamil Nadu, India"],
  ["Head office","Bengaluru","Sona Basecamp, Sona Towers, Vasanth Nagar, Bengaluru – 560001, Karnataka, India"],
  ["Branch office","Salem","Basement Floor, Sona College Campus, Junction Main Road, Salem – 636005, Tamil Nadu, India"],
];

export default async function Contact({searchParams}: {searchParams: Promise<{interest?: string | string[]}>}){
  const {interest} = await searchParams;
  const topic = interest === "research" ? interests[0] : interest === "technology" ? interests[1] : "";
  await connection();
  const configured=Boolean(process.env.RESEND_API_KEY && process.env.PARTNER_FROM_EMAIL);
  return <main id="home" className="partner">
    <StructuredData path="/contact"/>
    <Header partner/>
    <section className="hero">
      <Landscape/>
      <div className="ornament"><Convergence/></div>
      <p className="label">Partner with us</p>
      <h1>Let’s advance intelligence<br/> <em>together.</em></h1>
      <p className="lead">We welcome enterprises, researchers, startups and individuals who share our ambition to advance artificial intelligence.</p>
      <div className="actions">
        <a className="button dark" href="#partnerships">Explore partnerships <span>↓</span></a>
        <a className="button light" href="#enquiry">Get in touch <span>↗</span></a>
      </div>
    </section>
    <section className="shell opportunities" id="partnerships">
      <h2>Ways to <em>partner with us.</em></h2>
      <div className="grid md:grid-cols-3 gap-8">
        {partnerships.map(([title,body],i)=><article key={title}>
          <div className="art"><Figure index={[0,2,1][i]}/></div>
          <h3>{title}</h3><p>{body}</p>
        </article>)}
      </div>
    </section>
    <section id="enquiry">
      <div className="shell">
        <p className="label">Partnership enquiry</p>
        <h2>Start a <em>conversation.</em></h2>
        <div className="enquiry-layout">
          <Enquiry initialTopic={topic} configured={configured}/>
          <aside>
            <h3>Direct contact</h3>
            <dl>
              <dt>General enquiries</dt><dd><a href="mailto:hello@infinitica.com">hello@infinitica.com ↗</a></dd>
              <dt>Direct enquiries</dt><dd><a href="mailto:josh@infinitica.com">josh@infinitica.com ↗</a></dd>
              <dt>Working hours</dt><dd>9 AM – 7 PM IST</dd>
            </dl>
          </aside>
        </div>
      </div>
    </section>
    <section className="shell offices" id="offices">
      <p className="label">Our presence</p>
      <h2>Rooted in India. <em>Open to the world.</em></h2>
      <div className="grid md:grid-cols-3 gap-8">
        {offices.map(([type,city,address],i)=><article key={type} className="flex flex-col">
          <div className="art"><Skyline index={i}/></div>
          <p className="label mt-7">{type}</p><h3>{city}</h3>
          <address className="grow not-italic">{address}</address>
          <a className="mt-5 self-start" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(address)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${city} ${type} in Maps`}>Open in Maps ↗</a>
        </article>)}
      </div>
    </section>
    <Footer/>
  </main>;
}
