import project1 from "../assets/restaraunt.png";
import project2 from "../assets/weather.png";
import project3 from "../assets/portfolio.png";
import project4 from "../assets/samudash.gif";
import projectAeo from "../assets/aeo-tracker.jpg";
import caseStudyPrd from "../assets/prd-cover.png";

export const HERO_CONTENT = `A client-facing professional turning customer data, market research, and user feedback into structured, actionable insights — combining hands-on B2B GTM experience with self-taught technical grounding.`;

export const ABOUT_TEXT = `I'm a Product Management-focused professional with hands-on experience in client success, GTM strategy, and requirements gathering at a B2B AI company. I've built ICP frameworks, led market research, and translated customer feedback into structured briefs used by product and engineering teams. My background is a little unconventional — a hospitality degree, not a business or CS one — but it's given me a strong customer-first instinct that pairs well with self-taught technical skills in Python and SQL. I am a Certified Scrum Product Owner (CSPO) and look to grow into Product Management roles where I can turn ambiguity into structure.`;

export const EXPERIENCES = [
	{
		year: "Sep 2025 – Present",
		role: "Business & Product Analyst — B2B AI Sales",
		company: "KnowDis AI & MoleculeAI",
		description:
			"One of three founding members of the Sales & Marketing function, building GTM processes and ICP frameworks from scratch (vetted 3000+ prospects, leading to 20 client demos). Gathered and prioritized customer requirements across 2 AI products, conducting QA testing across 4-5 enterprise search clients (flagging ~40 issues/company) and translating findings into sprint-ready user stories and acceptance criteria for engineering and data science teams.",
		technologies: ["Product Requirements", "GTM Strategy", "User Stories", "QA Audits", "B2B AI", "Jira"]
	},
	{
		year: "Dec 2024 – Jun 2025",
		role: "Business Analytics Intern",
		company: "DOPESAUCE",
		description:
			"Gathered and structured requirements across 50+ international client accounts, authoring client-facing feature BRDs that accelerated customer onboarding. Designed and deployed interactive analytical dashboards to visualize feature adoption, KPI metrics, and project health, working directly with executive stakeholders to cut delivery turnaround time by over 50%.",
		technologies: ["BRD Development", "Business Analytics", "Dashboards", "Requirement Gathering", "Stakeholder Management"]
	},
	{
		year: "Jun 2023 – Jul 2023",
		role: "Digital Marketing Intern",
		company: "Growisto",
		description:
			"Analysed product performance data and refined PPC campaigns using Amazon PPC and keyword analytics tools; keyword strategy and A+ Content optimisation improved ROAS and drove a 15% increase in organic sales across managed listings.",
		technologies: ["Data Analysis", "Amazon PPC", "Keyword Strategy", "Conversion Optimization"]
	},
	{
		year: "Dec 2021 – Apr 2022",
		role: "Management Intern",
		company: "ITC Maurya",
		description:
			"Managed cross-functional stakeholder coordination across F&B, front desk, housekeeping, and events teams in a 24/7 high-pressure environment — building customer-first execution and communication skills.",
		technologies: ["Cross-Functional Coordination", "Operations", "Stakeholder Management"]
	}
];

// Featured Case Studies — headline content
export const CASE_STUDIES = [
	{
		title: "Why 70% of Searches Fail on India's Top E-Commerce Apps",
		subtitle: "A Search Relevance Audit & PRD for Visual + Hinglish Search",
		image: caseStudyPrd,
		description:
			"A comprehensive product requirement document and relevance audit across live Indian e-commerce platforms, mapping 50+ real-world query failure modes to core ML embedding limitations. Features a 3-phase technical roadmap, system architecture diagrams, and RICE prioritization.",
		technologies: ["Product Strategy", "PRD", "RICE Prioritization", "ML Embeddings", "User Research"],
		link: "https://drive.google.com/file/d/1O61qLTwiXzbV1mSnVRW3MgUd9j4HyFNR/view?usp=drive_link"
	}
];

// Side Projects — hands-on technical projects
export const PROJECTS = [
	{
		title: "AEO Share-of-Voice & Search Audit Tool",
		image: projectAeo,
		description:
			"Engineered an automated multi-LLM pipeline querying OpenAI, Gemini, and Perplexity to benchmark brand visibility and calculate competitive Share-of-Voice scores across high-intent buyer queries. Automates response parsing, position scoring (0–100), and HTML dashboard reporting.",
		technologies: ["Python", "REST APIs", "Multi-LLM", "OpenAI", "Gemini", "Perplexity"],
		link: "https://github.com/Rsaluja02/aeo-sov-tracker"
	},
	{
		title: "Weather App",
		image: project2,
		description:
			"Integrated two third-party APIs (GeoDB + OpenWeather), making data-presentation decisions around which metrics to surface, how to handle edge cases, and designing a 5-day forecast UX that balances density with clarity.",
		technologies: ["HTML", "CSS", "JS", "React", "GeoDB API", "OpenWeather API"],
		link: "https://rsaluja02.github.io/React-Weather-App/"
	},
	{
		title: "SamuDash",
		image: project4,
		description:
			"Built end-to-end — from scoping game mechanics and designing 3 custom maps to managing an 8-bit asset pipeline and iterating on player feedback. A ground-up exercise in shipping a complete product solo.",
		technologies: ["Python", "Pygame"],
		link: "https://github.com/Rsaluja02/SamuDash"
	},
	{
		title: "Fine Dining Restaurant Website",
		image: project1,
		description:
			"Designed the information architecture and user flows for a restaurant site — prioritising menu discoverability, reservation CTAs, and a premium visual identity that matched the brand's positioning.",
		technologies: ["HTML", "CSS", "JS", "React"],
		link: "https://rsaluja02.github.io/Restaraunt-app/"
	}
];

// Product Skills — badges for PM competencies
export const PRODUCT_SKILLS = [
	"GTM Strategy",
	"Requirements Gathering",
	"Stakeholder Management",
	"Cross-Functional Coordination",
	"Data-Driven Prioritisation",
	"Agile / Scrum Methodologies",
	"Backlog Management",
	"User Story Mapping"
];

export const CERTIFICATIONS = [
	{
		title: "Certified Scrum Product Owner (CSPO)",
		issuer: "Scrum Alliance",
		date: "August 2026"
	},
	{
		title: "Artificial Intelligence and Data Science",
		issuer: "MSME",
		date: "March 2025"
	},
	{
		title: "Introduction to Programming with Python",
		issuer: "Harvard / CS50P",
		date: "May 2025"
	},
	{
		title: "Advanced React",
		issuer: "Meta",
		date: "May 2024"
	}
];
