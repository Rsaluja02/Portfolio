import { CASE_STUDIES, PROJECTS } from "../constants";
import { motion } from "motion/react";

const Projects = () => {
	return (
		<div className="border-b border-neutral-900 pb-4">
			{/* ── Case Studies — hidden until ready, set SHOW_CASE_STUDIES to true to reveal ── */}
			{false && (
			<>
			<motion.h2
				id="projects"
				whileInView={{ opacity: 1, y: 0 }}
				initial={{ opacity: 0, y: -100 }}
				transition={{ duration: 1 }}
				className="my-20 text-center text-5xl">
				Case Studies
			</motion.h2>
			<div>
				{CASE_STUDIES.map((study, index) => (
					<motion.div
						key={index}
						whileInView={{ opacity: 1, y: 0 }}
						initial={{ opacity: 0, y: 50 }}
						transition={{ duration: 0.8 }}
						className="mb-12 mx-auto max-w-3xl rounded-2xl border border-purple-700/30 bg-purple-900/10 p-8 backdrop-blur-sm">
						<h3 className="mb-4 text-2xl font-semibold text-white">
							{study.title}
						</h3>
						<p className="mb-6 text-lg text-neutral-300 leading-relaxed">
							{study.description}
						</p>
						<div className="mb-6 flex flex-wrap gap-2">
							{study.technologies.map((tech, i) => (
								<span
									key={i}
									className="rounded-full border border-purple-600/40 bg-purple-900/30 px-4 py-1.5 text-sm font-medium text-purple-300">
									{tech}
								</span>
							))}
						</div>
						<a
							href={study.link}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-block btn bg-gradient-to-r from-rose-600 to-violet-900 text-lg font-bold rounded-full border-none px-8 py-3 hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out">
							View Case Study
						</a>
					</motion.div>
				))}
			</div>
			</>
			)}

			{/* ── Side Projects — hands-on technical projects ── */}
			<motion.h2
				id="projects"
				whileInView={{ opacity: 1, y: 0 }}
				initial={{ opacity: 0, y: -100 }}
				transition={{ duration: 1 }}
				className="mt-28 mb-6 text-center text-3xl text-neutral-300">
				Side Projects
			</motion.h2>
			<motion.p
				whileInView={{ opacity: 1 }}
				initial={{ opacity: 0 }}
				transition={{ duration: 0.8 }}
				className="mb-16 text-center text-neutral-500 text-lg">
				Hands-on technical projects
			</motion.p>
			<div>
				{" "}
				{PROJECTS.map((project, index) => (
					<div
						key={index}
						className="mb-8 gap-5 flex flex-wrap lg:justify-center text-center ">
						<motion.div
							whileInView={{ opacity: 1, x: 0 }}
							initial={{ opacity: 1, x: -100 }}
							transition={{ duration: 1 }}
							className="w-full lg:w-1/4 justify-items-center mr-2 ">
							<img
								src={project.image}
								width={300}
								height={300}
								alt={project.title}
								className="mb-6 rounded"
							/>
						</motion.div>
						<motion.div
							whileInView={{ opacity: 1, x: 0 }}
							initial={{ opacity: 0, x: 100 }}
							transition={{ duration: 1 }}
							className="w-full max-w-xl lg:w-3/4 justify-items-center">
							<h6 className="mb-2 font-semibold">{project.title}</h6>
							<p className="mb-4 text-neutral-400">{project.description}</p>
							{project.technologies.map((tech, index) => (
								<span
									key={index}
									className="mr-2 rounded bg-neutral-900 py-1 px-2 text-sm font-medium text-purple-700">
									{tech}
								</span>
							))}
							<div className="flex w-1/2 justify-center">
								<a
									href={project.link}
									target="_blank"
									className="text-center my-6 btn bg-gradient-to-r from-rose-600 to-violet-900 text-l font-bold rounded-full border-none px-6 py-4 hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out">
									View Project
								</a>
							</div>
						</motion.div >
					</div>
				))}
			</div>
		</div>
	);
};

export default Projects;
