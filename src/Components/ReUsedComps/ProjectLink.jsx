/** @format */

import React from "react";
import Button from "./Button";
import { FaArrowRight } from "react-icons/fa";
export default function ProjectLink({ name, link, bgImg }) {
	function visitLink() {
		window.open(link, "_blank");
	}

	return (
		<div className="mobL:aspect-square rounded-sm overflow-hidden group/cont flex flex-col items-center justify-between p-8 max-mobXL:p-4 bg-pink-500 max-mobL:h-fit max-mobL:flex-row gap-2 relative">
			<div className=" project-link-bg overflow-hidden  w-full h-full absolute left-0 top-0 z-[1]"></div>
			<img
				src={bgImg}
				alt="project_thumbnail"
				className="absolute transition-all duration-500 group-hover/cont:scale-[1.1] left-0 top-0 w-full h-full object-cover z-0"
			/>
			<h2 className="text-2xl md:text-[1.3rem] max-sm:text-[1rem] max-mobL:leading-[1.5rem] text-white mobM:text-[1.3rem] mobL:text-[1.5rem] mobXL:text-[2rem] z-10">
				{name}
			</h2>
			<div className="absolute max-mobL:h-[70%] max-mobL:top-1/2 max-mobL:translate-y-[-50%] max-mobL:w-[25%] w-[80%] mobXL:left-1/2 max-mobL:right-5 max-mobL:flex max-mobL:items-center bottom-[10%] mobXL:translate-x-[-50%]  z-10">
				<button
					onClick={visitLink}
					type="submit"
					className="rounded-sm  w-full h-full text-white justify-center  group relative flex items-center gap-2 py-2 px-4 mt-3 max-mobL:mt-0 border border-white hover:text-[#141b3f] cursor-pointer whitespace-nowrap bg-transparent overflow-hidden z-0"
				>
					<span>
						VISIT <span className="max-mobL:hidden">SITE</span>
					</span>
					<FaArrowRight className="max-mobL:hidden" />
					<span className="bg-[#dbdcde]  h-0 absolute bottom-0 left-0 w-full transform transition-all duration-300 inline-block group-hover:h-full z-[-10]"></span>
				</button>
			</div>
		</div>
	);
}
