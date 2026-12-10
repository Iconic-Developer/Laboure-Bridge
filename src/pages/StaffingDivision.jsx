import React from 'react';
import './staffing-division.css';
import Footer from '../components/Footer.jsx';
import Navbar from '../components/NavbarCSS';

const Icon = ({ name, size = 25 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
  };

  const paths = {
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
    building: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 21V9h6v12M7 7h.01M17 7h.01M7 11h.01M17 11h.01M7 15h.01M17 15h.01"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 6-7"/><path d="M16 6h4v4"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.1 10.3a16 16 0 0 0 6.6 6.6l1.9-1.9a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z"/>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    clipboard: <><rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-3-1.5 1.5 1.5 0 0 0-3 1.5ZM8 11h8M8 15h8M8 19h5"/></>,
  };

  return <svg {...common}>{paths[name] || paths.check}</svg>;
};

const services = [
  {
    icon: 'people',
    title: 'Permanent & Specialist Hiring',
    text: 'Professional, technical, supervisory and leadership recruitment across business functions.'
  },
  {
    icon: 'briefcase',
    title: 'Contract & Project Staffing',
    text: 'Workforce supply for defined assignments, project schedules and operating cycles.'
  },
  {
    icon: 'layers',
    title: 'Bulk & Campus Hiring',
    text: 'High-volume recruitment with ITI, diploma, engineering and graduate talent pipelines.'
  },
  {
    icon: 'chart',
    title: 'RPO & Workforce Support',
    text: 'Recruitment operations, sourcing support, payroll coordination and reporting.'
  },
];

const industries = [
  'Construction & EPC',
  'Infrastructure & Real Estate',
  'Manufacturing & Heavy Engineering',
  'Logistics & Warehousing',
  'Energy & Renewable Energy',
  'Automotive & Ancillary Manufacturing',
  'Steel & Cement',
  'Retail & Food Operations'
];

const roles = [
  {
    title: 'Construction & Infrastructure',
    text: 'Civil and site engineers, supervisors, foremen, bar benders, shuttering carpenters, masons, electricians, welders, plumbers, painters, fabricators, riggers, equipment operators, safety personnel and helpers.'
  },
  {
    title: 'Manufacturing & Engineering',
    text: 'CNC and VMC operators, fitters, welders, machine operators, electricians, maintenance technicians, production assistants, quality inspectors, fabricators and line supervisors.'
  },
  {
    title: 'Logistics & Facilities',
    text: 'Loaders, warehouse assistants, housekeeping personnel, forklift operators, dispatch coordinators, material-handling staff and shift supervisors.'
  },
  {
    title: 'Corporate & Professional',
    text: 'HR and talent acquisition, payroll and MIS, accounts, procurement, sales, customer support, administration and operations.'
  },
];

const steps = [
  ['01', 'Define', 'Understand the role, headcount, location, experience, pay range and joining timeline.'],
  ['02', 'Source', 'Build a sourcing plan through databases, referrals, local networks and institutions.'],
  ['03', 'Screen', 'Assess candidates against agreed skills, qualifications and role requirements.'],
  ['04', 'Select', 'Coordinate interviews, feedback, offer discussions and joining readiness.'],
  ['05', 'Deploy', 'Plan batch mobilisation, documentation, site reporting and induction support.'],
];

function WorkerIllustration() {
  return (
    <svg className="lbi-hero-art" viewBox="0 0 620 430" role="img" aria-label="Illustration of an industrial workforce and project site">
      <defs>
        <linearGradient id="lbi-sky" x1="0" x2="1">
          <stop stopColor="#fff9e9" />
          <stop offset="1" stopColor="#f3e7d2" />
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="596" height="406" rx="28" fill="url(#lbi-sky)" />
      <path d="M385 12h195a28 28 0 0 1 28 28v120H460Z" fill="#c65b1b" />
      <path d="M48 332h520" stroke="#d7d2c5" strokeWidth="32" strokeLinecap="round" />
      <path d="M344 105h205M344 155h205M344 205h205M380 105v150M445 105v150M510 105v150" stroke="#123543" strokeWidth="9" strokeLinecap="round" />
      <path d="M344 155h205M344 205h205" stroke="#c65b1b" strokeWidth="5" />

      {[105, 215, 325].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-22 328 -30 385M22 328 30 385" stroke="#123543" strokeWidth="12" strokeLinecap="round" />
          <rect x="-29" y="220" width="58" height="112" rx="18" fill={i === 1 ? '#c65b1b' : '#123543'} />
          <path d="M-28 270h56v17h-56Z" fill="#f3d51f" />
          <circle cy="185" r="28" fill="#c98d68" />
          <path d="M-34 174a34 34 0 0 1 68 0Z" fill="#f3d51f" stroke="#123543" strokeWidth="5" />
        </g>
      ))}

      <path d="M70 70h180" stroke="#f3d51f" strokeWidth="8" strokeLinecap="round" />
      <circle cx="555" cy="300" r="28" fill="#f3d51f" opacity=".9" />
      <path d="m542 300 9 9 18-20" fill="none" stroke="#123543" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function StaffingDivision() {
  return (
    <>
      <Navbar />

      <main className="lbi-staffing">
        <section className="lbi-hero">
          <div className="lbi-container lbi-hero-grid">
            <div className="lbi-hero-copy">
              <div className="lbi-eyebrow">
                <span /> STAFFING DIVISION
              </div>

              <h1>
                People Power<br />
                <em>Project Delivery.</em>
              </h1>

              <p className="lbi-lead">
                Connecting capable people with the opportunities that move businesses forward.
              </p>

              <p className="lbi-hero-sub">
                Recruitment · Contract Staffing · Project Mobilisation · Workforce Administration
              </p>

              <div className="lbi-actions">
                <a className="lbi-btn lbi-btn-primary" href="#staffing-contact">
                  Discuss your requirement <Icon name="arrow" size={19} />
                </a>

                <a className="lbi-text-link" href="#our-services">
                  Explore services <span>↓</span>
                </a>
              </div>

              <div className="lbi-trust-line">
                <span className="lbi-trust-dot" /> Construction <b>·</b> Infrastructure <b>·</b> EPC <b>·</b> Manufacturing
              </div>
            </div>

            <div className="lbi-hero-visual ">
            

              <WorkerIllustration />

              <div className="lbi-stamp">
                BRIDGING SKILL<br />
                WITH OPPORTUNITY
              </div>
            </div>
          </div>

          <div className="lbi-hero-bottom" />
        </section>

        <section className="lbi-stats">
          <div className="lbi-container lbi-stats-grid">
            <div>
              <strong>35,000<span>+</span></strong>
              <small>Active workers*</small>
            </div>

            <div>
              <strong>500<span>+</span></strong>
              <small>Projects completed*</small>
            </div>

            <div>
              <strong>100<span>+</span></strong>
              <small>Trusted clients*</small>
            </div>

            <div className="lbi-stats-note">
              A workforce-focused operating foundation, extending into specialist and professional staffing.
            </div>
          </div>

          <p className="lbi-container lbi-footnote">
            *Company-published website indicators. Figures should be reconfirmed before formal tender or vendor submissions.
          </p>
        </section>

        <section className="lbi-section" id="our-services">
          <div className="lbi-container">
            <div className="lbi-section-heading">
              <div>
                <div className="lbi-eyebrow">WHAT WE DO</div>
                <h2>
                  Staffing Solutions<br />
                  <em>Built Around Your Work.</em>
                </h2>
              </div>

              <p>
                From a single specialist hire to a multi-location workforce campaign, we bring recruitment coordination and practical mobilisation support together.
              </p>
            </div>

            <div className="lbi-service-grid">
              {services.map((s, i) => (
                <article className="lbi-service-card" key={s.title}>
                  <div className="lbi-card-top">
                    <span className="lbi-icon"><Icon name={s.icon} /></span>
                    <span className="lbi-card-number">0{i + 1}</span>
                  </div>

                  <h3>{s.title}</h3>
                  <p>{s.text}</p>

                  <a href="#staffing-contact" aria-label={`Enquire about ${s.title}`}>
                    <Icon name="arrow" size={19} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lbi-about">
          <div className="lbi-container lbi-about-grid">
            <div className="lbi-about-art">
              <div className="lbi-about-panel">
                <span className="lbi-outline-word">LBI</span>

                <div className="lbi-about-caption">
                  <span>PEOPLE FIRST.</span>
                  <strong>DELIVERY FOCUSED.</strong>
                </div>

                <div className="lbi-orbit lbi-orbit-one" />
                <div className="lbi-orbit lbi-orbit-two" />
                <div className="lbi-orbit-dot" />
              </div>
            </div>

            <div className="lbi-about-copy">
              <div className="lbi-eyebrow">ABOUT THE DIVISION</div>

              <h2>
                One Partner For<br />
                <em>The People Behind Progress.</em>
              </h2>

              <p>
                M/s Labour Bridges India (LBI) is extending its workforce solutions through a dedicated Staffing Division. The division is designed to help employers find, engage and deploy people across project, plant, site and corporate environments.
              </p>

              <p>
                We bring recruitment capability together with practical workforce mobilisation and administration support, helping clients coordinate hiring requirements through a single service partner.
              </p>

              <div className="lbi-values">
                {[
                  'Responsive requirement handling',
                  'Role-fit candidate sourcing',
                  'Clear client and candidate communication',
                  'Documented accountability',
                  'Worker welfare, safety and dignity'
                ].map(v => (
                  <div key={v}>
                    <Icon name="check" size={17} />
                    {v}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


<section className="lbi-client-section">
  <div className="lbi-container">
    <div className="lbi-client-card">

      {/* LEFT SIDE - IMAGE */}
      <div className="lbi-client-image">
        <img
          src="https://www.nanmai.co.in/images/logo.svg"
          alt="Client company logo"
        />
      </div>

      {/* RIGHT SIDE - CONTENT */}
      <div className="lbi-client-content">
        <span className="lbi-client-label">OUR CLIENT</span>

        <h2>
          A Partnership Built on Trust.
        </h2>

        <p>
          We value the opportunity to work with our client and
          support their workforce requirements through dedicated
          recruitment and staffing solutions.
        </p>

        <span className="lbi-client-location">
          Client Partner · India
        </span>
      </div>

    </div>
  </div>
</section>


        <section className="lbi-section lbi-workforce">
          <div className="lbi-container">
            <div className="lbi-centered-heading">
              <div className="lbi-eyebrow">WORKFORCE CAPABILITY</div>

              <h2>
                People For Every Part<br />
                <em>Of The Operation.</em>
              </h2>

              <p>
                Support for skilled, semi-skilled and unskilled requirements, alongside professional and supervisory recruitment.
              </p>
            </div>

            <div className="lbi-role-grid">
              {roles.map((r, i) => (
                <article className="lbi-role-card" key={r.title}>
                  <span className="lbi-role-index">0{i + 1}</span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lbi-industries">
          <div className="lbi-container lbi-industries-grid">
            <div>
              <div className="lbi-eyebrow lbi-eyebrow-light">WHERE WE WORK</div>

              <h2>
                Industry Knowledge.<br />
                <em>Workforce That Fits.</em>
              </h2>

              <p>
                Our core market alignment includes project-led and operational environments where role knowledge, location and mobilisation planning matter.
              </p>

              <a className="lbi-btn lbi-btn-light" href="#staffing-contact">
                Plan your workforce <Icon name="arrow" size={18} />
              </a>
            </div>

            <div className="lbi-industry-list">
              {industries.map((item, i) => (
                <div key={item}>
                  <span>0{i + 1}</span>
                  {item}
                  <Icon name="arrow" size={18} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lbi-section lbi-process">
          <div className="lbi-container">
            <div className="lbi-section-heading">
              <div>
                <div className="lbi-eyebrow">HOW WE DELIVER</div>

                <h2>
                  A Clear Path From<br />
                  <em>Brief To Joining.</em>
                </h2>
              </div>

              <p>
                Every engagement starts with a structured requirement discussion and an agreed service scope, responsibility matrix and delivery plan.
              </p>
            </div>

            <div className="lbi-steps">
              {steps.map(([n, t, d], i) => (
                <article className="lbi-step" key={n}>
                  <div className={`lbi-step-num ${i % 2 ? 'lbi-step-orange' : ''}`}>
                    {n}
                  </div>

                  <div className="lbi-step-line" />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>

            <div className="lbi-process-note">
              <Icon name="clipboard" size={23} />
              <p>
                <strong>After joining:</strong> Depending on the agreed service model, support may include attendance input coordination, replacement tracking, employee communication and periodic reporting.
              </p>
            </div>
          </div>
        </section>

        <section className="lbi-admin">
          <div className="lbi-container lbi-admin-grid">
            <div>
              <div className="lbi-eyebrow">BEYOND RECRUITMENT</div>

              <h2>
                Workforce Support<br />
                <em>With Clear Accountability.</em>
              </h2>

              <p>
                Where included in the contract, LBI can coordinate payroll and workforce administration workflows. Responsibilities are mapped to the legal employment arrangement, establishment, worker category, location and applicable law.
              </p>

              <div className="lbi-admin-tags">
                {[
                  'Attendance consolidation',
                  'Wage input validation',
                  'Employee master data',
                  'Payslip coordination',
                  'Invoice support',
                  'Query tracking',
                  'Monthly reconciliation'
                ].map(x => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </div>

            <div className="lbi-compliance-card">
              <div className="lbi-compliance-icon">
                <Icon name="shield" size={31} />
              </div>

              <h3>Compliance Is Mapped—Not Assumed.</h3>

              <p>Depending on the engagement, relevant areas may include:</p>

              <div className="lbi-compliance-list">
                {[
                  'EPF & ESI',
                  'Minimum wages, bonus & gratuity',
                  'Leave, overtime & professional tax',
                  'Labour welfare fund & insurance',
                  'Contract labour licensing',
                  'Registers, returns, safety & wage records'
                ].map(x => (
                  <div key={x}>
                    <Icon name="check" size={16} />
                    {x}
                  </div>
                ))}
              </div>

              <small>
                Statutory filings and remittances are performed by the entity legally responsible and duly authorised. The written agreement defines the responsibility split.
              </small>
            </div>
          </div>
        </section>

        <section className="lbi-why">
          <div className="lbi-container">
            <div className="lbi-centered-heading">
              <div className="lbi-eyebrow">THE LBI APPROACH</div>

              <h2>
                More Than Filling Vacancies.<br />
                <em>Building Workforce Readiness.</em>
              </h2>

              <p>
                Our objective is to help clients plan workforce demand, improve joining readiness and reduce avoidable hiring friction.
              </p>
            </div>

            <div className="lbi-why-grid">
              {[
                {
                  i: 'search',
                  t: 'Role-matched sourcing',
                  d: 'Sourcing shaped around skills, qualifications, location and the actual job brief.'
                },
                {
                  i: 'clock',
                  t: 'Mobilisation planning',
                  d: 'Joining batches, local sourcing and site-readiness considerations planned together.'
                },
                {
                  i: 'chart',
                  t: 'Delivery visibility',
                  d: 'Clear updates on vacancy, sourcing, selection, offer and joining status.'
                },
                {
                  i: 'shield',
                  t: 'Responsible coordination',
                  d: 'Transparent scope allocation, worker dignity and documented accountability.'
                }
              ].map(x => (
                <article key={x.t}>
                  <Icon name={x.i} size={27} />
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lbi-contact" id="staffing-contact">
          <div className="lbi-container lbi-contact-inner">
            <div>
              <div className="lbi-eyebrow lbi-eyebrow-light">LET'S BUILD YOUR TEAM</div>

              <h2>
                Tell Us What Your<br />
                <em>Workforce Needs.</em>
              </h2>

              <p>
                Share your job descriptions or manpower schedule, headcount by role and location, expected joining dates, compensation range and preferred engagement model. We can then prepare a role-wise sourcing and mobilisation proposal.
              </p>
            </div>

            <div className="lbi-contact-card">
              <span className="lbi-contact-label">START A STAFFING CONVERSATION</span>

              <a href="mailto:aj@labourbridges.com?subject=Staffing%20Division%20Enquiry">
                <Icon name="mail" /> aj@labourbridges.com
              </a>

              <a href="tel:+919363651657">
                <Icon name="phone" /> +91 93636 51657
              </a>

              <div className="lbi-contact-location">
                <Icon name="pin" /> Chennai, India
              </div>

              <a className="lbi-btn lbi-btn-primary lbi-contact-btn" href="/contact">
                Send an enquiry <Icon name="arrow" size={18} />
              </a>
            </div>
          </div>

        </section>

     
      </main>
      <Footer />
    </>
  );
}