import { CERTIFICATIONS } from "../constants";

const Certifications = () => {
	return (
		<section id="certifications" aria-labelledby="certifications-heading" className="py-20">
			<h2 id="certifications-heading" className="mb-10 text-3xl md:text-4xl font-bold tracking-tight">
				Certifications<span className="square-dot" aria-hidden="true" />
			</h2>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{CERTIFICATIONS.map((cert, index) => (
					<div
						key={index}
						className="bg-[var(--surface)] shadow-[var(--shadow-tinted)] p-6 flex flex-col justify-between">
						<div>
							<h3 className="mb-2 text-base font-semibold text-[var(--text)]">{cert.title}</h3>
							<p className="text-[var(--muted)] text-sm font-medium mb-4">{cert.issuer}</p>
						</div>
						<p className="font-mono-label text-xs text-[var(--muted)]">{cert.date}</p>
					</div>
				))}
			</div>
		</section>
	);
};

export default Certifications;
