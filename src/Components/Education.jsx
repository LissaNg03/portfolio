/** @format */

import React, { useEffect, useRef, useState } from "react";
import EducationBtn from "./ReUsedComps/EducationBtn";
import LocalAPI from "..";
import { useContext } from "react";

import { scrollYContext } from "../HomePage/Home";

export default function Education() {
	const { innerWidth } = useContext(scrollYContext);
	const { EducationInfo } = LocalAPI();
	const DOMEduBtn = useRef([]);
	const cont = useRef(null);
	const [state, setState] = useState(false);

	function handleClick(e, index) {
		setState((prev) => !prev);
		e.currentTarget.classList.toggle("activeButton");
		DOMEduBtn.current.map((el, i) => {
			el.firstElementChild.style.backgroundColor = "#cbd5e1";
			el.firstElementChild.style.color = "#111";
		});
		if (e.currentTarget.classList.contains("activeButton")) {
			e.currentTarget.style.backgroundColor = "dodgerblue";
			e.currentTarget.style.color = "#fff";
		}
	}

	useEffect(() => {
		cont.current.firstElementChild.firstElementChild.style.backgroundColor =
			"dodgerblue";
		cont.current.firstElementChild.firstElementChild.style.color = "#fff";
	}, []);

	useEffect(() => {
		DOMEduBtn.current.map((el, i) => {
			if (el.firstElementChild.style.backgroundColor === "dodgerblue") {
				if (innerWidth < 673) {
					el.firstElementChild.nextElementSibling.style.height = "150px";
				} else {
					el.firstElementChild.nextElementSibling.style.height = "128px";
				}

				el.firstElementChild.lastElementChild.textContent = "-";
			} else {
				el.firstElementChild.nextElementSibling.style.height = "0";
				el.firstElementChild.classList.remove("activeButton");
				el.firstElementChild.lastElementChild.textContent = "+";
			}
		});
	}, [state]);

	return (
		<section
			id="education"
			className="h-fit max-mobL:h-fit mobL:h-fit  p-10 flex flex-col justify-start items-start gap-4 max-mobL:p-5 tracking-wide min-h-fit"
		>
			<div className="mt-5 ">
				<p className="text-orange-500">EDUCATION</p>
				<h2 className="xl:text-[2rem] mt-5 text-2xl font-heading">
					MY QUALIFICATION?
				</h2>
			</div>

			<div
				ref={cont}
				className="w-full mt-5 education-btn-cont flex justify-between items-start gap-1 h-fit flex-col"
			>
				{EducationInfo.map((edInfo, index) => {
					return (
						<EducationBtn
							ref={(el) => (DOMEduBtn.current[index] = el)}
							key={index}
							edInfo={edInfo}
							handleClick={handleClick}
							index={index}
						/>
					);
				})}
			</div>
		</section>
	);
}
