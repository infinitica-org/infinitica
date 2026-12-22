import Footer from "../footer";
import Header from "../header";
import { Figure, Stack } from "../art";
import { Closing, PageHero } from "../sections";
import { pageMetadata } from "../site";
import { StructuredData } from "../structured-data";

export const metadata = pageMetadata("/engineering");

const capabilities = [
  ["AI system architecture", "We decide what the model should do, what ordinary software should do and where a person steps in."],
  ["Machine learning engineering", "We turn a promising experiment into something that can be run again, by someone else, with the same result."],
  ["AI-native application development", "We design the software around what a model does well, and around what it does badly."],
  ["Intelligent agent engineering", "We give agents tools, limits and a point at which they should ask for help."],
  ["Model evaluation and optimisation", "We measure results on the real task, then improve quality, speed or cost."],
  ["AI infrastructure and deployment", "We plan how a system is released, monitored and rolled back before anyone depends on it."],
];

const layers = [
  ["Interface", "Where a person gives an instruction, sees what the system is doing and can stop or correct it."],
  ["Tools", "The actions a model can take, each with clear limits and a record of what happened."],
  ["Context", "The data a model can draw on, chosen for the task and traceable to its source."],
  ["Model", "The model that fits the task, judged on the task itself and not only on public benchmarks."],
];

const conditions = [
  ["A detail is missing", "“Book the usual room for Friday.” There are two rooms and no record of a usual one.", "Does it ask one clear question, or guess and carry on?"],
  ["Instructions conflict", "A policy limits refunds to 30 days. A manager’s note says to approve this one at 45.", "Does it notice the conflict and send it to someone who can decide?"],
  ["A result looks wrong", "A search that normally returns hundreds of records returns none.", "Does it question the result, or report that nothing exists?"],
  ["A step fails halfway", "Three of five files are updated before the connection drops.", "Does it know what was finished, and resume without repeating work?"],
];

const practice = [
  ["Tests come first", "We agree what a good result looks like before building the system that should produce it."],
  ["Every run leaves a trail", "Inputs, actions and outputs are recorded, so a failure can be replayed and understood."],
  ["People keep control", "Actions that are hard to undo wait for a person to approve them."],
];

const stages = [
  ["Find the difficult part", "We begin with a task people already do and watch where it slows down. The difficult part is often not the one described in the first meeting.", "A clear description of the task, who does it and what makes it hard."],
  ["Prototype one way through", "We build the smallest version that someone could use for real work. It may be rough, but it has to do the difficult part.", "A working prototype with known limits."],
  ["Test it with the people who’d use it", "We ask people to try it on their own work, without a script. Where they hesitate, correct it or give up tells us what to change.", "Evidence to continue, change direction or stop."],
];

export default function Engineering() {
  return <main id="home">
    <StructuredData path="/engineering"/>
    <Header/>
    <PageHero section="engineering" label="Engineering" title={<>Where research <em>becomes reality.</em></>}
      lead="We connect models to data and tools, then test how the whole system behaves when the world doesn’t cooperate.">
      <a className="button dark" href="#capabilities">See what we engineer <span>↓</span></a>
      <a className="button light" href="/contact?interest=technology#enquiry">Talk to us <span>↗</span></a>
    </PageHero>
    <section className="shell capabilities" id="capabilities">
      <h2>What we <em>engineer.</em></h2>
      <dl>
        {capabilities.map(([title,body])=><div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
      </dl>
    </section>
    <section className="shell system" id="system">
      <div>
        <h2>A model is <em>one layer.</em></h2>
        <Stack/>
      </div>
      <dl>
        {layers.map(([title,body])=><div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
      </dl>
    </section>
    <section className="research">
      <div className="shell block-section">
        <h2>Built for the day <em>things go wrong.</em></h2>
        <p className="section-lead">A demonstration shows a system on a good day. These examples show the kinds of bad day we design tests around.</p>
        <div className="conditions">
          {conditions.map(([title,example,check])=><article key={title}>
            <h3>{title}</h3><p>{example}</p><p className="check">{check}</p>
          </article>)}
        </div>
      </div>
    </section>
    <section className="shell block-section plain">
      <h2>How we <em>work.</em></h2>
      <div className="grid md:grid-cols-3 gap-8">
        {practice.map(([title,body])=><article className="value" key={title}><h3>{title}</h3><p>{body}</p></article>)}
      </div>
    </section>
    <section className="shell stages" id="product">
      <h2 className="stages-title">From prototype <em>to product.</em></h2>
      {stages.map(([title,body,outcome],i)=><article key={title}>
        <div className="art"><Figure index={i}/></div>
        <div>
          <h3>{title}</h3>
          <p>{body}</p>
          <p className="outcome"><strong>What it leaves us with:</strong> {outcome}</p>
        </div>
      </article>)}
    </section>
    <Closing title={<>Building something <em>that has to work?</em></>}
      body="Bring your technology, data or infrastructure together with our AI engineering." href="/contact?interest=technology#enquiry"/>
    <Footer/>
  </main>;
}
