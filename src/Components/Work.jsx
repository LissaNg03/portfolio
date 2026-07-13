/** @format */

import React from "react";
import LocalAPI from "..";
import ProjectLink from "./ReUsedComps/ProjectLink";

export default function Work() {
	const { MyProjects } = LocalAPI();
	return (
		<section id="work" className=" workSection max-mobL:p-5 min-h-fit">
			<div className="mt-5 ">
				<p className="text-orange-500">PROJECTS</p>
				<h2 className="xl:text-[2rem] mt-5 text-2xl font-heading">
					VERY FEW OF MY WORK?
				</h2>
			</div>
			<div className=" flex justify-end items-center w-full">
				<a href="https://github.com/LissaNg03" target="_blank" className="">
					more... on Github
				</a>
			</div>
			<div className="flex flex-col gap-5 w-full h-full overflow-y-auto overflow-x-clip  p-2">
				<div className="grid gap-2  w-full grid-cols-3 max-mobL:flex max-mobL:flex-col ">
					<h2 className="col-span-3 text-green-500 border-b-2 border-green-500 opacity-70">
						beginner
					</h2>
					{MyProjects.beginner.map((el, index) => {
						return (
							<ProjectLink
								key={index}
								name={el.name}
								link={el.link}
								bgImg={el.backgroundImg}
							/>
						);
					})}
				</div>
				<div className="grid gap-2  w-full grid-cols-3 max-mobL:flex max-mobL:flex-col">
					<h2 className="col-span-3 text-orange-500 border-b-2 border-orange-500 opacity-70">
						intermediate
					</h2>
					{MyProjects.intermediate.map((el, index) => {
						return (
							<ProjectLink
								key={index}
								name={el.name}
								link={el.link}
								bgImg={el.backgroundImg}
							/>
						);
					})}
				</div>
				<div className="grid gap-2  w-full grid-cols-3 max-mobL:flex max-mobL:flex-col">
					<h2 className="col-span-3 text-red-500 border-b-2 border-red-500 opacity-70">
						expert
					</h2>
					{MyProjects.expert.map((el, index) => {
						return (
							<ProjectLink
								key={index}
								name={el.name}
								link={el.link}
								bgImg={el.backgroundImg}
							/>
						);
					})}
				</div>
			</div>
		</section>
	);
}
