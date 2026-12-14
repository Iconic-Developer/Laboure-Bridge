import React, { useEffect, useState } from "react";
import "./SkillDevelopment.css";
import SkillDevelopmentClient from "./SkillDevelopmentClient.jsx";
import Navbar from "../components/NavbarCSS";
import Footer from "../components/Footer";

const services = [
  {
    title: "Corporate Skill Development",
    category: "Training",
    icon: "target",
    description:
      "Customized learning journeys that improve employee capability, productivity and organizational growth.",
    points: [
      "Leadership and communication",
      "Customer relationship management",
      "Sales, negotiation and team building",
      "Problem solving and decision making",
      "Workplace behaviour and business etiquette",
    ],
  },
  {
    title: "Construction Workforce Development",
    category: "Technical skills",
    icon: "hardhat",
    description:
      "Structured technical training and practical workforce development for construction and infrastructure projects.",
    points: [
      "Electricians, plumbers and fitters",
      "Masons, carpenters and civil helpers",
      "Bar benders, steel fixers and scaffolders",
      "Welders, fabricators and painters",
      "Site supervisors and safety stewards",
    ],
  },
  {
    title: "Human Resource Development",
    category: "HR capability",
    icon: "users",
    description:
      "Capability-building programs that prepare HR professionals to support modern workforce operations.",
    points: [
      "Talent acquisition and recruitment operations",
      "Payroll and labour compliance",
      "HR documentation and employee lifecycle",
      "HRMS, analytics and performance management",
      "Industrial relations and HR policies",
    ],
  },
  {
    title: "Resource Mobilisation",
    category: "Workforce",
    icon: "network",
    description:
      "Dedicated recruitment teams identify, screen, mobilise and deploy manpower across India.",
    points: [
      "Construction and infrastructure projects",
      "Manufacturing plants and warehouses",
      "Engineering and corporate hiring",
      "FMCG, logistics and facility management",
      "Digital sourcing and regional mobilisation",
    ],
  },
  {
    title: "Learning & Development",
    category: "L&D",
    icon: "book",
    description:
      "Flexible learning solutions that help employees stay capable and competitive in changing workplaces.",
    points: [
      "Employee induction and functional training",
      "Technical upskilling and leadership programs",
      "Behavioural, compliance and safety training",
      "Digital and AI-based learning modules",
      "Assessment, certification and succession planning",
    ],
  },
  {
    title: "Campus Employability Solutions",
    category: "Education",
    icon: "graduation",
    description:
      "Partnerships with educational institutions to improve graduate employability and placement readiness.",
    points: [
      "Resume building and mock interviews",
      "Group discussions and communication skills",
      "Personality development and career counselling",
      "Industry orientation and internships",
      "Pre-placement training and campus drives",
    ],
  },
  {
    title: "Internship & Apprenticeship",
    category: "Early careers",
    icon: "briefcase",
    description:
      "Industry-oriented opportunities that help candidates move from academics into professional careers.",
    points: [
      "Practical industry exposure and projects",
      "Corporate mentorship and leadership exposure",
      "HR internships and recruitment operations",
      "Construction projects and digital HR",
      "Payroll, L&D and performance evaluation",
    ],
  },
  {
    title: "Recruitment & Staffing",
    category: "Talent acquisition",
    icon: "clipboard",
    description:
      "Comprehensive recruitment services for organizations across multiple sectors.",
    points: [
      "Permanent, contract and temporary staffing",
      "Executive search and project staffing",
      "Bulk hiring and campus hiring",
      "Payroll outsourcing and RPO",
      "Vendor staffing and workforce planning",
    ],
  },
  {
    title: "Digital Learning Solutions",
    category: "Technology",
    icon: "monitor",
    description:
      "Scalable digital learning experiences powered by modern learning technologies.",
    points: [
      "Learning management systems (LMS)",
      "Mobile and video-based learning",
      "Interactive assessments and certifications",
      "Progress dashboards and learning analytics",
      "Microlearning and corporate knowledge portals",
    ],
  },
  {
    title: "HR Consulting & Workforce Advisory",
    category: "Advisory",
    icon: "chart",
    description:
      "Practical advisory support to strengthen workforce strategy and HR operations.",
    points: [
      "Workforce planning and recruitment strategy",
      "HR audits and organization design",
      "Competency mapping and performance frameworks",
      "Talent management and learning strategy",
      "Employer branding and digital HR transformation",
    ],
  },
];

const strengths = [
  "Experienced recruitment professionals",
  "Nationwide resource mobilisation",
  "Construction & industrial hiring expertise",
  "Dedicated Learning & Development team",
  "AI-driven learning solutions",
  "Customized corporate training",
  "Campus recruitment network",
  "Strong industry partnerships",
  "Ethical recruitment practices",
  "Transparent processes",
  "Fast turnaround time",
  "Compliance-focused operations",
  "Client-centric service delivery",
  "Quality candidate screening",
  "Long-term workforce partnerships",
];

const industries = [
  "Construction",
  "Civil Engineering",
  "Infrastructure",
  "Roads & Highways",
  "Manufacturing",
  "Warehousing",
  "Logistics",
  "Retail",
  "FMCG",
  "Hospitality",
  "Healthcare",
  "Facility Management",
  "Energy",
  "Renewable Energy",
  "Oil & Gas",
  "Information Technology",
  "Banking & Financial Services",
  "Education",
  "Government Projects",
  "Public Sector Organizations",
];

const coreServices = [
  "Recruitment & Staffing",
  "Construction Manpower Supply",
  "HR Consulting",
  "Skill Development",
  "Learning & Development",
  "Campus Hiring",
  "Internship & Apprenticeship",
  "Resource Mobilisation",
  "Payroll Solutions",
  "AI-Based Learning Solutions",
  "Workforce Consulting",
  "Corporate Training",
];

function Icon({ name, size = 26 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  const paths = {
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
        <path d="m16.5 7.5 4-4" />
      </>
    ),
    hardhat: (
      <>
        <path d="M3 14a9 9 0 0 1 18 0v2H3z" />
        <path d="M12 5v9M7 8l1 6m8-6-1 6M2 19h20" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    network: (
      <>
        <circle cx="12" cy="5" r="3" />
        <circle cx="5" cy="19" r="3" />
        <circle cx="19" cy="19" r="3" />
        <path d="m10.5 7.5-4 8.5m7-8.5 4 8.5M8 19h8" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" />
        <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8m-8 4h7" />
      </>
    ),
    graduation: (
      <>
        <path d="m2 9 10-5 10 5-10 5z" />
        <path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
      </>
    ),
    clipboard: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V3h6v1M8 10h8m-8 4h8m-8 4h5" />
      </>
    ),
    monitor: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8m-4-4v4" />
      </>
    ),
    chart: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 3 3 6-7" />
        <path d="M16 6h4v4" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    arrow: (
      <>
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
        <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
      </>
    ),
  };
  return <svg {...common}>{paths[name] || paths.spark}</svg>;
}

function SectionHeading({ eyebrow, title, text, light = false }) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function LabourBridgesPage() {
  const [activeService, setActiveService] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setActiveService(null);
        setContactOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeService || contactOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeService, contactOpen]);

  const closeModal = () => {
    setActiveService(null);
    setContactOpen(false);
  };

  return (
    <>
      <Navbar />
      <main className="lbi-page">
     
        <nav className="lbi-nav">
          
        </nav>

        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="lbi-container hero-inner">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span className="pulse-dot" /> PEOPLE. POTENTIAL. PROGRESS.
              </div>
              <h1>
                Bridging <em>Skill</em>
                <br />
                with Opportunity.
              </h1>
              <p className="hero-lead">
                Building India's workforce for tomorrow through skill
                development, recruitment excellence and industry-focused
                training solutions.
              </p>
              <div className="hero-actions">
                <a className="btn btn-orange" href="#services">
                  Explore our services <Icon name="arrow" size={17} />
                </a>
                <button
                  className="btn btn-outline-light"
                  
                >
                 <a href="/contact">Partner with us</a>
                </button>
              </div>
              <div className="hero-proof">
                <div className="proof-icon">
                  <Icon name="spark" size={19} />
                </div>
                <span>
                  <b>One workforce partner.</b>
                  <br />
                  From talent development to deployment.
                </span>
              </div>
            </div>
            <div
              className="hero-art"
              aria-label="Illustration of connected people and workforce development"
            >
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="hero-visual-card visual-main">
                <div className="visual-top">
                  <span className="visual-dot" />
                  <span>WORKFORCE ECOSYSTEM</span>
                  <span className="visual-menu">•••</span>
                </div>
                <div className="visual-people">
                  <div className="person person-a">
                    <span>✦</span>
                  </div>
                  <div className="person person-b">
                    <span>+</span>
                  </div>
                  <div className="person person-c">
                    <span>↗</span>
                  </div>
                </div>
                <div className="visual-connection">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="visual-caption">
                  <b>Talent meets opportunity</b>
                  <small>Skills · People · Progress</small>
                </div>
              </div>
              <div className="float-card float-training">
                <span className="float-icon">
                  <Icon name="graduation" />
                </span>
                <span>
                  <b>Skill development</b>
                  <small>Learn. Grow. Excel.</small>
                </span>
              </div>
              <div className="float-card float-hiring">
                <span className="float-icon orange">
                  <Icon name="users" />
                </span>
                <span>
                  <b>Talent mobilisation</b>
                  <small>Right people, right roles</small>
                </span>
              </div>
              <div className="hero-orbit-label">
                INDIA <span>→</span> FUTURE READY
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="lbi-container hero-bottom-inner">
              <span>INTEGRATED WORKFORCE SOLUTIONS</span>
              <div>
                <i /> Recruitment <i /> Learning & Development <i /> Workforce
                Consulting
              </div>
            </div>
          </div>
        </section>

        <section className="intro-section" id="about">
          <div className="lbi-container intro-grid">
            <div className="intro-aside">
              <span className="eyebrow">WHO WE ARE</span>
              <div className="intro-number">
                01<span>/ ABOUT US</span>
              </div>
              <div className="intro-line" />
            </div>
            <div className="intro-content">
              <h2>
                Connecting talent.
                <br />
                <em>Creating possibilities.</em>
              </h2>
              <p className="intro-bold">
                At M/s Labour Bridges India, we are committed to transforming
                India's workforce by connecting talent with meaningful
                employment opportunities.
              </p>
              <p>
                Through skill development, recruitment excellence, workforce
                consulting and industry-focused training, we help bridge the gap
                between education, employability and sustainable careers.
              </p>
              <p>
                Our integrated ecosystem brings together recruitment, learning &
                development, resource mobilisation, HR consulting,
                apprenticeship programs, campus engagement, digital learning and
                industry-specific training.
              </p>
              <a className="text-link" href="#vision">
                Discover our purpose <Icon name="arrow" size={17} />
              </a>
            </div>
            <div className="intro-stats">
              <div className="stat-card">
                <span className="stat-symbol">
                  <Icon name="network" size={22} />
                </span>
                <b>Integrated</b>
                <small>Workforce ecosystem</small>
              </div>
              <div className="stat-card">
                <span className="stat-symbol">
                  <Icon name="target" size={22} />
                </span>
                <b>Industry-focused</b>
                <small>Learning & recruitment</small>
              </div>
              <div className="stat-card">
                <span className="stat-symbol">
                  <Icon name="spark" size={22} />
                </span>
                <b>Future-ready</b>
                <small>Skills and careers</small>
              </div>
            </div>
          </div>
        </section>

        <section className="purpose-section" id="vision">
          <div className="lbi-container purpose-grid">
            <div className="purpose-card vision-card">
              <div className="purpose-icon">
                <Icon name="spark" size={28} />
              </div>
              <span className="eyebrow">OUR VISION</span>
              <h3>Building a trusted future for India's workforce.</h3>
              <p>
                To become India's most trusted workforce development and
                manpower solutions organization by creating employment
                opportunities, developing skilled professionals and empowering
                businesses.
              </p>
              <span className="purpose-index">01</span>
            </div>
            <div className="purpose-card mission-card">
              <div className="purpose-icon">
                <Icon name="target" size={28} />
              </div>
              <span className="eyebrow">OUR MISSION</span>
              <h3>Bridging industry needs with workforce capabilities.</h3>
              <p>
                To deliver innovative recruitment solutions, skill development
                programs, workforce consulting and technology-driven learning
                experiences that improve employability, productivity and
                organizational success.
              </p>
              <span className="purpose-index">02</span>
            </div>
            <div className="purpose-side">
              <span className="eyebrow">OUR BELIEF</span>
              <h3>
                People are the foundation of every successful organization.
              </h3>
              <p>
                We help individuals build capabilities and organizations build
                stronger teams.
              </p>
              <div className="belief-mark">
                LB<span>.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="philosophy-section">
          <div className="lbi-container philosophy-grid">
            <div>
              <span className="eyebrow">OUR APPROACH</span>
              <h2>
                Developing more than <em>technical skills.</em>
              </h2>
              <p>
                Modern industries need people with technical expertise, the
                right attitude, communication skills, workplace ethics and
                adaptability. Our holistic approach prepares individuals for
                long-term professional success.
              </p>
            </div>
            <div className="focus-list">
              {[
                "Industry-oriented learning",
                "Practical exposure",
                "Employability enhancement",
                "Technical competency",
                "Behavioural excellence",
                "Leadership development",
                "Workplace productivity",
                "Continuous learning",
                "Digital transformation",
                "Career progression",
              ].map((item, i) => (
                <div className="focus-item" key={item}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {item}
                  <Icon name="check" size={17} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="lbi-container">
            <SectionHeading
              eyebrow="WHAT WE DO"
              title={
                <>
                  Solutions that move
                  <br />
                  <em>workforces forward.</em>
                </>
              }
              text="An integrated range of services designed to help businesses find the right people, build the right skills and create lasting workforce value."
            />
            <div className="services-grid">
              {services.map((service, index) => (
                <button
                  className="service-card"
                  key={service.title}
                  onClick={() => setActiveService(service)}
                >
                  <div className="service-card-top">
                    <span className="service-icon">
                      <Icon name={service.icon} size={25} />
                    </span>
                    <span className="service-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="service-category">{service.category}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-more">
                    Explore service <Icon name="arrow" size={16} />
                  </span>
                </button>
              ))}
            </div>
            <div className="services-note">
              <Icon name="spark" size={19} />
              <span>
                Training can be delivered through classroom sessions, virtual
                instructor-led learning, self-paced digital courses, workshops
                or blended learning models.
              </span>
            </div>
          </div>
        </section>

        <section className="industries-section" id="industries">
          <div className="lbi-container industries-grid">
            <div className="industries-copy">
              <span className="eyebrow">WHERE WE WORK</span>
              <h2>
                Supporting the industries that <em>build India.</em>
              </h2>
              <p>
                Our programs and workforce solutions are designed to meet the
                evolving needs of businesses across diverse sectors.
              </p>
              <a className="btn btn-orange" href="mailto:aj@labourbridges.com">
                Discuss your requirement <Icon name="arrow" size={16} />
              </a>
            </div>
            <div className="industry-tags">
              {industries.map((industry, i) => (
                <span
                  key={industry}
                  className={
                    i < 4 ? "industry-tag highlighted" : "industry-tag"
                  }
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="why-section" id="why-us">
          <div className="lbi-container why-grid">
            <div className="why-copy">
              <span className="eyebrow">THE LABOUR BRIDGES ADVANTAGE</span>
              <h2>
                One partner.
                <br />
                <em>Many possibilities.</em>
              </h2>
              <p>
                Businesses choose Labour Bridges India because we combine
                recruitment expertise with workforce development capabilities.
              </p>
              <div className="why-callout">
                <span>
                  <Icon name="check" size={19} />
                </span>
                <b>People-first values. Quality-led delivery.</b>
              </div>
            </div>
            <div className="strengths-grid">
              {strengths.map((strength, i) => (
                <div className="strength-item" key={strength}>
                  <span>
                    <Icon name="check" size={15} />
                  </span>
                  {strength}
                </div>
              ))}
            </div>
          </div>
        </section>


{/* OUR PARTNERS SECTION */}
<section className="our-partners-section">
  <div className="partners-container">

    <div className="partners-heading">
      <span className="partners-tag">OUR PARTNERS</span>
      <h2>Driving Skills Through <span>Collaboration</span></h2>
      <p>
        Working alongside India's skill development initiatives
        to support training, employment and workforce development.
      </p>
    </div>

    <div className="partners-grid">

      {/* Skill India */}
      <a
        href="https://www.skillindiadigital.gov.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="partner-card"
      >
        <div className="partner-logo">
          <img
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Skill_India_Logo.jpg"
            alt="Skill India"
          />
        </div>
        <h3>Skill India</h3>
        <p>Empowering India through skill development and vocational training.</p>
        <span className="partner-link">Visit Website ↗</span>
      </a>

      {/* Ministry */}
      <a
        href="https://www.msde.gov.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="partner-card"
      >
        <div className="partner-logo">
          <img
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Ministry_of_Skill_Development_and_Entrepreneurship.svg"
            alt="Ministry of Skill Development and Entrepreneurship"
          />
        </div>
        <h3>Ministry of Skill Development &amp; Entrepreneurship</h3>
        <p>Government of India</p>
        <span className="partner-link">Visit Website ↗</span>
      </a>

      {/* NAPS */}
      <a
        href="https://www.apprenticeshipindia.gov.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="partner-card"
      >
        <div className="partner-logo naps-logo">
          <span>NAPS</span>
          <small>ON THE JOB SKILLING</small>
        </div>
        <h3>NAPS</h3>
        <p>National Apprenticeship Promotion Scheme.</p>
        <span className="partner-link">Visit Website ↗</span>
      </a>

    </div>
  </div>
</section>

<section>
  <SkillDevelopmentClient />
</section>


        <section className="commitment-section">
          <div className="lbi-container commitment-inner">
            <div className="commitment-art">
              <div className="commitment-circle">
                <Icon name="network" size={72} />
              </div>
              <span className="commitment-orbit orbit-a" />
              <span className="commitment-orbit orbit-b" />
            </div>
            <div className="commitment-copy">
              <span className="eyebrow">OUR COMMITMENT</span>
              <h2>
                Every skill creates a possibility. Every opportunity builds a
                future.
              </h2>
              <p>
                Every candidate we train, every employee we recruit and every
                organization we serve contributes to our larger mission of
                building a stronger, more skilled and more productive India.
              </p>
              <p>
                Through innovation, integrity, technology and people-first
                values, we continue to bridge the gap between talent and
                opportunity.
              </p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="lbi-container cta-inner">
            <div>
              <span className="eyebrow">LET'S BUILD WHAT'S NEXT</span>
              <h2>
                Your workforce goals.
                <br />
                <em>Our shared mission.</em>
              </h2>
              <p>
                Whether you're an employer, educational institution, government
                organization or career aspirant, let's create the right path
                forward.
              </p>
            </div>
            <div className="cta-actions">
              <button
                className="btn btn-orange"
                onClick={() => (window.location.href = "/contact")}
              >
                Partner with Labour Bridges <Icon name="arrow" size={17} />
              </button>
            
            </div>
            <div className="cta-watermark">LB.</div>
          </div>
        </section>

        

        {(activeService || contactOpen) && (
          <div
            className="modal-backdrop"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div
              className="lbi-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <button
                className="modal-close"
                onClick={closeModal}
                aria-label="Close dialog"
              >
                ×
              </button>
              {activeService ? (
                <>
                  <span className="eyebrow">{activeService.category}</span>
                  <div className="modal-icon">
                    <Icon name={activeService.icon} size={30} />
                  </div>
                  <h2 id="modal-title">{activeService.title}</h2>
                  <p>{activeService.description}</p>
                  <h4>What we offer</h4>
                  <ul>
                    {activeService.points.map((point) => (
                      <li key={point}>
                        <Icon name="check" size={16} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="btn btn-orange modal-cta"
                    href={`mailto:aj@labourbridges.com?subject=${encodeURIComponent("Enquiry: " + activeService.title)}`}
                  >
                    Enquire about this service <Icon name="arrow" size={16} />
                  </a>
                </>
              ) : (
                <>
                  <span className="eyebrow">START A CONVERSATION</span>
                  <div className="modal-icon">
                    <Icon name="network" size={30} />
                  </div>
                  <h2 id="modal-title">Let's build a stronger workforce.</h2>
                  <p>
                    Tell us what your organization or career journey needs. Our
                    team would be glad to connect.
                  </p>
                  <div className="contact-options">
                    <a href="mailto:aj@labourbridges.com">
                      <span>Email us</span>
                      <b>aj@labourbridges.com</b>
                    </a>
                    <a
                      href="https://www.labourbridges.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>Visit our website</span>
                      <b>www.labourbridges.com</b>
                    </a>
                  </div>
                  <a
                    className="btn btn-orange modal-cta"
                    href="mailto:aj@labourbridges.com?subject=Partnership%20Enquiry"
                  >
                    Send an enquiry <Icon name="arrow" size={16} />
                  </a>
                </>
              )}
            </div>
          </div>
        )}
      </main>
      ;
      <Footer />
    </>
  );
}
