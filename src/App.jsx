import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Technologies from "./components/Technologies";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Testimonials from "./components/Testimonials";
// import PersonalLife from "./components/PersonalLife";
import ContactUs from "./components/Contacts";

const App = () => {
	const [theme, setTheme] = useState(() => {
		if (typeof window !== "undefined") {
			return window.localStorage.getItem("portfolio-theme") || "dark";
		}
		return "dark";
	});

	useEffect(() => {
		document.documentElement.setAttribute("data-theme", theme);
		window.localStorage.setItem("portfolio-theme", theme);
	}, [theme]);

	const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

	return (
		<MotionConfig reducedMotion="user">
			<div className="min-h-[100dvh] overflow-x-clip bg-[var(--bg)] text-[var(--text)] antialiased transition-colors duration-200 selection:bg-[var(--accent-soft)] selection:text-[var(--text)]">
				<a
					href="#main-content"
					className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[var(--keycap-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--keycap-text)] focus:outline-none">
					Skip to main content
				</a>

				<div className="mx-auto max-w-5xl px-5 sm:px-8">
					<Navbar theme={theme} onToggleTheme={toggleTheme} />
					<main id="main-content">
						<Hero />
						<About />
						<Experience />
						<Technologies />
						<Projects />
						<Certifications />
						<Testimonials />
						{/* <PersonalLife /> */}
						<ContactUs />
					</main>
					<footer className="py-10 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--muted)] font-mono-label">
						<span>© {new Date().getFullYear()} Raushan Saluja</span>
						<span>Built with React &amp; Tailwind CSS</span>
					</footer>
				</div>
			</div>
		</MotionConfig>
	);
};

export default App;
