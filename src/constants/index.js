import project1 from "../assets/restaraunt.png"
import project2 from "../assets/weather.png";
import project3 from "../assets/portfolio.png"; // keeping asset, removed from projects list
import project4 from "../assets/samudash.gif";

export const HERO_CONTENT = `A client-facing professional turning customer data, market research, and user feedback into structured, actionable insights — combining hands-on B2B GTM experience with self-taught technical grounding.`;

export const ABOUT_TEXT = `I'm a Product Management-focused professional with hands-on experience in client success, GTM strategy, and requirements gathering at a B2B AI company. I've built ICP frameworks, led market research, and translated customer feedback into structured briefs used by product and engineering teams. My background is a little unconventional — a hospitality degree, not a business or CS one — but it's given me a strong customer-first instinct that pairs well with self-taught technical skills in Python and SQL. I'm currently pursuing my CSPO certification and looking to grow into Product Management roles where I can turn ambiguity into structure.`;

export const EXPERIENCES = [

];

// Featured Case Studies — headline content
export const CASE_STUDIES = [
	{
		title: "Case Study: Why Spotify Needs a 'Filter by Language' Feature",
		description:
			"A PM case study analyzing a multi-year, unresolved user request on Spotify's own Community forum — including competitive research, a proposed MVP, and success metrics.",
		technologies: ["Product Strategy", "User Research", "Competitive Analysis"],
		link: "#", // TODO: Replace with your case study doc/page link
	},
];

// Side Projects — hands-on technical projects
export const PROJECTS = [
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
	},
	{
		title: "Weather App",
		image: project2,
		description:
			"Integrated two third-party APIs (GeoDB + OpenWeather), making data-presentation decisions around which metrics to surface, how to handle edge cases, and designing a 5-day forecast UX that balances density with clarity.",
		technologies: ["HTML", "CSS", "JS", "React", "GeoDB API", "OpenWeather API"],
		link: "https://rsaluja02.github.io/React-Weather-App/"
	},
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
		date: "August 2026",
	},
	{
		title: "Artificial Intelligence and Data Science",
		issuer: "MSME",
		date: "March 2025",
	},
	{
		title: "Introduction to Programming with Python",
		issuer: "Harvard / CS50P",
		date: "May 2025",
	},
	{
		title: "Advanced React",
		issuer: "Meta",
		date: "May 2024",
	}
];
