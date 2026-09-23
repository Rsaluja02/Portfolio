import { CASE_STUDIES, PROJECTS } from "../constants";
import { motion } from "motion/react";

const Projects = () => {
	return (
		<div className="border-b border-neutral-900 pb-16">
			{/* ── Featured Case Studies ── */}
			<motion.h2
				id="case-studies"
				whileInView={{ opacity: 1, y: 0 }}
				initial={{ opacity: 0, y: -100 }}
				transition={{ duration: 1 }}
				className="my-20 text-center text-4xl">
				Featured Case Studies &amp; PRDs
			</motion.h2>

			<div className="mb-24">
				{CASE_STUDIES.map((study, index) => (
					<motion.div
						key={index}
						whileInView={{ opacity: 1, y: 0 }}
						initial={{ opacity: 0, y: 50 }}
						transition={{ duration: 0.8 }}
						className="mx-auto max-w-4xl rounded-2xl border border-purple-700/40 bg-gradient-to-br from-purple-950/20 via-neutral-900/40 to-slate-900/60 p-6 md:p-8 backdrop-blur-md shadow-2xl">
						<div className="flex flex-col md:flex-row gap-8 items-center">
							{study.image && (
								<motion.div
									whileHover={{ scale: 1.02 }}
									transition={{ duration: 0.3 }}
									className="w-full md:w-2/5 flex-shrink-0">
									<a
										href={study.link}
										target="_blank"
										rel="noopener noreferrer"
										className="block overflow-hidden rounded-xl border border-purple-600/30 shadow-xl group">
										<img
											src={study.image}
											alt={study.title}
											className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
										/>
									</a>
								</motion.div>
							)}
							<div className="w-full md:w-3/5">
								{study.subtitle && (
									<span className="inline-block text-xs uppercase tracking-wider font-semibold text-rose-400 bg-rose-950/50 border border-rose-800/40 px-3 py-1 rounded-full mb-3">
										{study.subtitle}
									</span>
								)}
								<h3 className="mb-3 text-2xl font-bold text-white leading-snug">
									{study.title}
								</h3>
								<p className="mb-5 text-sm text-neutral-300 leading-relaxed text-justify">
									{study.description}
								</p>
								<div className="mb-6 flex flex-wrap gap-2">
									{study.technologies.map((tech, i) => (
										<span
											key={i}
											className="rounded-full border border-purple-600/40 bg-purple-900/30 px-3 py-1 text-xs font-medium text-purple-300">
											{tech}
										</span>
									))}
								</div>
								<a
									href={study.link}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-block btn bg-gradient-to-r from-rose-600 to-violet-900 text-sm font-bold text-white rounded-full border-none px-7 py-3 hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out">
									View Case Study &amp; PRD →
								</a>
							</div>
						</div>
					</motion.div>
				))}
			</div>

			{/* ── Side Projects — hands-on technical projects ── */}
			<motion.h2
				id="projects"
				whileInView={{ opacity: 1, y: 0 }}
				initial={{ opacity: 0, y: -100 }}
				transition={{ duration: 1 }}
				className="mt-20 mb-4 text-center text-4xl text-neutral-200">
				Projects &amp; Prototypes
			</motion.h2>
			<motion.p
				whileInView={{ opacity: 1 }}
				initial={{ opacity: 0 }}
				transition={{ duration: 0.8 }}
				className="mb-16 text-center text-neutral-400 text-base">
				Hands-on technical builds, automated AI pipelines, and consumer MVPs
			</motion.p>
			<div>
				{PROJECTS.map((project, index) => (
					<div
						key={index}
						className="mb-12 gap-6 flex flex-wrap lg:justify-center items-center text-left">
						<motion.div
							whileInView={{ opacity: 1, x: 0 }}
							initial={{ opacity: 0, x: -100 }}
							transition={{ duration: 1 }}
							className="w-full lg:w-1/4 flex justify-center lg:justify-end">
							<a
								href={project.link}
								target="_blank"
								rel="noopener noreferrer"
								className="block overflow-hidden rounded-xl border border-neutral-800 hover:border-purple-600/50 transition-colors">
								<img
									src={project.image}
									alt={project.title}
									className="w-full max-w-[280px] h-[180px] object-cover rounded-xl hover:scale-105 transition-transform duration-300"
								/>
							</a>
						</motion.div>
						<motion.div
							whileInView={{ opacity: 1, x: 0 }}
							initial={{ opacity: 0, x: 100 }}
							transition={{ duration: 1 }}
							className="w-full max-w-xl lg:w-3/4">
							<h3 className="mb-2 font-semibold text-xl text-white">
								{project.title}
							</h3>
							<p className="mb-4 text-neutral-300 text-sm leading-relaxed text-justify">
								{project.description}
							</p>
							<div className="flex flex-wrap gap-2 mb-4">
								{project.technologies.map((tech, i) => (
									<span
										key={i}
										className="rounded bg-neutral-900 py-1 px-2.5 text-xs font-medium text-purple-400 border border-neutral-800">
										{tech}
									</span>
								))}
							</div>
							<div>
								<a
									href={project.link}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-block btn bg-gradient-to-r from-rose-600 to-violet-900 text-xs uppercase tracking-wider font-bold text-white rounded-full border-none px-6 py-2.5 hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out">
									View Project →
								</a>
							</div>
						</motion.div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Projects;
