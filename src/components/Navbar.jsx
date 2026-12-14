/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa6";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
	{ label: "About", href: "#about" },
	{ label: "Experience", href: "#experience" },
	{ label: "Work", href: "#case-studies" },
	{ label: "Contact", href: "#contact" },
];

const Navbar = ({ theme, onToggleTheme }) => {
	const [scrolled, setScrolled] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<header className="sticky top-4 z-40 pt-4 mb-10">
			<nav
				aria-label="Primary"
				className={`flex items-center justify-between gap-4 px-5 py-3 transition-all duration-200 ${
					scrolled
						? "rounded-full border border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md shadow-sm"
						: "border-b border-[var(--border)] bg-transparent rounded-none px-0"
				}`}>
				<a
					href="#hero"
					className="text-base font-bold tracking-tight whitespace-nowrap rounded">
					raushan<span className="square-dot" aria-hidden="true" />
				</a>

				<div className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--muted)]">
					{NAV_LINKS.map((item) => (
						<a
							key={item.href}
							href={item.href}
							className="whitespace-nowrap hover:text-[var(--text)] transition-colors rounded px-1 py-0.5">
							{item.label}
						</a>
					))}
				</div>

				<div className="flex items-center gap-2">
					<a
						href="https://github.com/Rsaluja02/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub profile"
						className="p-2 text-[var(--muted)] hover:text-[var(--text)] transition-colors rounded-full">
						<FaGithub aria-hidden="true" className="text-lg" />
					</a>
					<a
						href="https://www.linkedin.com/in/raushansaluja/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="LinkedIn profile"
						className="p-2 text-[var(--muted)] hover:text-[var(--text)] transition-colors rounded-full">
						<FaLinkedin aria-hidden="true" className="text-lg" />
					</a>
					<button
						type="button"
						onClick={onToggleTheme}
						aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
						className="ml-1 p-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap">
						{theme === "dark" ? <FiSun aria-hidden="true" className="text-base" /> : <FiMoon aria-hidden="true" className="text-base" />}
					</button>
					<button
						type="button"
						onClick={() => setMobileOpen((prev) => !prev)}
						aria-expanded={mobileOpen}
						aria-controls="mobile-nav"
						aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
						className="md:hidden p-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap">
						{mobileOpen ? <FiX aria-hidden="true" className="text-base" /> : <FiMenu aria-hidden="true" className="text-base" />}
					</button>
				</div>
			</nav>

			{mobileOpen && (
				<div
					id="mobile-nav"
					className="md:hidden mt-2 border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col gap-3 text-sm">
					{NAV_LINKS.map((item) => (
						<a
							key={item.href}
							href={item.href}
							onClick={() => setMobileOpen(false)}
							className="py-1.5 text-[var(--muted)] hover:text-[var(--text)] transition-colors">
							{item.label}
						</a>
					))}
				</div>
			)}
		</header>
	);
};

export default Navbar;
