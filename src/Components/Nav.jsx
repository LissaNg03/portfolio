/** @format */

import React, { useContext, useEffect, useRef, useState } from "react";
import LocalAPI from "..";
import { scrollYContext } from "../HomePage/Home";

export default function Nav() {
	const [windowH, setWindowH] = useState(window.innerHeight);
	const { scrollY } = useContext(scrollYContext);
	const { navLinks } = LocalAPI();
	const DOMlinks = useRef([]);

	useEffect(() => {
		function handleWindowHeight() {
			setWindowH(window.innerHeight);
		}
		window.addEventListener("resize", handleWindowHeight);

		return () => {
			window.removeEventListener("resize", handleWindowHeight);
		};
	}, []);

	useEffect(() => {
		if (scrollY < windowH * 0.65) {
			DOMlinks.current.forEach((element) => element.classList.remove("active"));
			DOMlinks.current[0].classList.add("active");
		} else if (scrollY < windowH * 0.65 * 2.6) {
			DOMlinks.current.forEach((element) => element.classList.remove("active"));
			DOMlinks.current[1].classList.add("active");
		} else if (scrollY < windowH * 0.65 * 3.6) {
			DOMlinks.current.forEach((element) => element.classList.remove("active"));
			DOMlinks.current[2].classList.add("active");
		} else if (scrollY < windowH * 0.65 * 4.6) {
			DOMlinks.current.forEach((element) => element.classList.remove("active"));
			DOMlinks.current[3].classList.add("active");
		} else if (scrollY < windowH * 0.65 * 7) {
			DOMlinks.current.forEach((element) => element.classList.remove("active"));
			DOMlinks.current[4].classList.add("active");
		} else if (scrollY < windowH * 0.65 * 10) {
			DOMlinks.current.forEach((element) => element.classList.remove("active"));
			DOMlinks.current[5].classList.add("active");
		}
	}, [scrollY]);

	function handleLinkBorder(e, index) {
		DOMlinks.current.forEach((element) => element.classList.remove("active"));
		DOMlinks.current[index].classList.add("active");
	}

	useEffect(() => {
		DOMlinks.current[0].classList.add("active");
	}, []);

	return (
		<nav className="w-full my-5">
			<ul className="flex flex-col items-center justify-between gap-3 ">
				{navLinks.map((linkName, index) => {
					return (
						<li key={index} className=" text-center block mb-[10px]">
							<a
								ref={(el) => el && (DOMlinks.current[index] = el)}
								onClick={(e) => handleLinkBorder(e, index)}
								href={`#${linkName.toLowerCase()}`}
								className="relative text-center uppercase transition-all duration-500 group"
							>
								{linkName}
								<span className="underline"></span>
							</a>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
