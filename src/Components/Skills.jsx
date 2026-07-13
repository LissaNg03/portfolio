/** @format */

import React from "react";
import LocalAPI from "..";
import SkillLevel from "./ReUsedComps/SkillLevel";
export default function Skills() {
	const { skillsLevels } = LocalAPI();

	return (
		<section
			id="skills"
			className="h-fit max-mobL:min-h-screen max-mobL:h-fit p-10 flex flex-col justify-center items-start gap-4 max-mobL:p-5 tracking-wide min-h-fit"
		>
			<div className="mt-5 scroll-fade-up">
				<p className="text-orange-500">SPECIALTY</p>
				<h2 className="xl:text-[2rem] mt-5 text-2xl font-heading">
					MY SKILLS?
				</h2>
			</div>
			<p className="xl:text-[1.3rem] scroll-fade-up mt-5">
				I currently specialize in HTML5, CSS3, TailwindCSS, JavaScript, React,
				and Framer Motion to bring ideas to life with smooth interactions and
				modern designs. With these powerful tools, i can create websites that
				don’t just look good, but feel intuitive and perform well across all
				devices.
			</p>

			<div className="skills-cont w-full mt-5 grid grid-cols-[repeat(2,1fr)] gap-3 h-fit max-mobL:grid-cols-1 ">
				{skillsLevels.map((skill, index) => {
					return <SkillLevel key={index} skill={skill} />;
				})}
			</div>
		</section>
	);
}
