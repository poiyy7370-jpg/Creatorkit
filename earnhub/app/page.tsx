const features = [
  { icon: "▶", title: "Sponsored video campaigns", text: "View advertiser-approved video content and complete clearly explained campaign tasks. Rewards are shown before you begin." },
  { icon: "▤", title: "Surveys & research", text: "Take part in eligible surveys and research tasks. Each campaign explains its requirements and reward." },
  { icon: "✓", title: "Everyday tasks", text: "Explore product information, feedback activities and other advertiser-funded tasks with transparent completion rules." },
];
const steps = [
  { n: "01", title: "Create your account", text: "Sign up when registration opens and keep your account details secure." },
  { n: "02", title: "Choose a campaign", text: "Review the sponsor, task instructions, eligibility and offered reward before participating." },
  { n: "03", title: "Get verified", text: "Valid completions are checked against campaign rules before any reward is credited." },
];
export default function Home() {
  return <main>
    <header className="shell topbar">
      <a className="brand" href="#"><span className="brand-mark">E</span> EarnHub<span className="grad">PK</span></a>
      <nav className="navlinks"><a href="#how">How it works</a><a href="#tasks">Campaigns</a><a href="#advertisers">For advertisers</a><a href="#faq">FAQs</a></nav>
      <div className="nav-actions"><a className="btn btn-light" href="#advertisers">Advertise with us</a><a className="btn btn-primary" href="#join">Get early access</a></div>
    </header>
    <section className="hero">
      <div className="shell hero-grid">
        <div>
          <span className="eyebrow"><i className="dot"/> BUILT FOR PAKISTAN</span>
          <h1>Make your time online <span className="grad">count.</span></h1>
          <p className="hero-copy">Discover sponsored campaigns, surveys and useful online tasks in one transparent place. EarnHub is building a rewards platform designed for people and businesses across Pakistan.</p>
          <div className="hero-buttons"><a className="btn btn-primary" href="#join">Join the waitlist <span aria-hidden="true">→</span></a><a className="btn btn-light" href="#advertisers">I’m an advertiser</a></div>
          <div className="trust-row"><span>✓ Clear task instructions</span><span>✓ Transparent rewards</span><span>✓ Pakistan-focused</span></div>
        </div>
        <div className="preview" aria-label="Illustrative dashboard preview">
          <div className="preview-head"><span className="preview-title">Your rewards dashboard</span><span className="live">PREVIEW</span></div>
          <div className="balance"><small>Available rewards</small><strong>Rs. 0.00</strong><div className="balance-foot">Demo preview · No real balance or payouts</div></div>
          <div className="preview-list">
            <div className="preview-task"><span className="task-icon">▶</span><span className="task-info"><b>Sponsored video</b><small>Example campaign · 2 min</small></span><span className="reward">Sample</span></div>
            <div className="preview-task"><span className="task-icon">▤</span><span className="task-info"><b>Consumer survey</b><small>Example research · 5 min</small></span><span className="reward">Sample</span></div>
            <div className="preview-task"><span className="task-icon">✓</span><span className="task-info"><b>Product feedback</b><small>Example task · 3 min</small></span><span className="reward">Sample</span></div>
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="tasks"><div className="shell">
      <div className="section-head"><span className="kicker">One platform, more ways to participate</span><h2>Explore campaigns that value your time</h2><p className="sub">EarnHub will host advertiser-funded activities with clear eligibility, honest reward terms and checks for valid completion.</p></div>
      <div className="cards">{features.map(f=><article className="card" key={f.title}><div className="card-icon">{f.icon}</div><h3>{f.title}</h3><p>{f.text}</p></article>)}</div>
    </div></section>
    <section className="section section-soft" id="how"><div className="shell">
      <div className="section-head"><span className="kicker">Simple and transparent</span><h2>How EarnHub is designed to work</h2><p className="sub">A straightforward journey from campaign discovery to verified completion.</p></div>
      <div className="steps">{steps.map(s=><article className="step" key={s.n}><div className="step-num">{s.n}</div><h3>{s.title}</h3><p>{s.text}</p></article>)}</div>
    </div></section>
    <section className="section" id="advertisers"><div className="shell"><div className="advertiser"><div><span className="kicker" style={{color:"#8fe0b8"}}>For brands & businesses</span><h2>Put your campaign in front of an engaged audience.</h2><p>Promote products, gather opted-in feedback and run clearly measured sponsored activities. Tell us about your campaign and our team will discuss eligibility, audience fit and pricing.</p></div><a className="btn" href="mailto:partnerships@earnhub.pk?subject=EarnHub%20advertising%20enquiry">Discuss a campaign →</a></div></div></section>
    <section className="section section-soft" id="faq"><div className="shell"><div className="section-head"><span className="kicker">Good to know</span><h2>Frequently asked questions</h2></div><div className="faq">
      <div className="faq-item"><b>Is EarnHub open for earning right now?</b><p>Not yet. This is an early platform preview. User registration, live campaigns and payouts will open only after advertiser partnerships, funding, payment arrangements and required checks are in place.</p></div>
      <div className="faq-item"><b>Are the rewards shown real?</b><p>No. Any amounts shown in previews are illustrative only. No earnings or payouts are currently being offered or guaranteed.</p></div>
      <div className="faq-item"><b>How can my business advertise?</b><p>Use the campaign enquiry link to tell us about your business, audience and campaign goals. Campaigns are subject to review and written agreement.</p></div>
      <div className="faq-item"><b>How are tasks approved?</b><p>Each campaign will have its own published eligibility and completion rules. Only valid, verified activity can qualify for a reward.</p></div>
    </div></div></section>
    <section className="section" id="join"><div className="shell"><div className="section-head"><span className="kicker">Coming soon</span><h2>Be first to hear when EarnHub launches</h2><p className="sub">We are preparing the platform and speaking with potential campaign partners. Email us to register your interest.</p><a className="btn btn-primary" href="mailto:hello@earnhub.pk?subject=EarnHub%20early%20access">Register interest by email →</a></div></div></section>
    <footer className="footer"><div className="shell"><div className="footer-grid"><div><a className="brand" href="#"><span className="brand-mark">E</span> EarnHub<span style={{color:"#8fe0b8"}}>PK</span></a><p>A Pakistan-focused rewards platform in development. Transparent campaigns, clear terms and responsible advertising.</p></div><div className="footer-links"><a href="#how">How it works</a><a href="#advertisers">Advertisers</a><a href="mailto:hello@earnhub.pk">Contact</a></div></div><div className="legal">© {new Date().getFullYear()} EarnHub Pakistan. All rights reserved. EarnHub is currently a preview, not a live earning or payment service. Rewards are not guaranteed. All campaigns will be subject to advertiser approval, applicable policies and published terms.</div></div></footer>
  </main>;
}
