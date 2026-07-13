/** @format */

import React, { useState, useEffect, useRef, createContext } from "react";
import Header from "../Components/Header";
import Aside from "../Components/Aside";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Skills from "../Components/Skills";
import Education from "../Components/Education";
import Contact from "../Components/Contact";
import Work from "../Components/Work";
import Footer from "../Components/Footer";

export const scrollYContext = createContext();

export default function Home() {
	const main = useRef(null);
	const [scrollY, setScrollY] = useState(0);
	const [innerWidth, setInnerWidth] = useState(window.innerWidth);

	useEffect(() => {
		function handleScroll() {
			setScrollY(main.current.scrollTop);
		}
		function handleWinResize() {
			setInnerWidth((prev) => window.innerWidth);
		}

		main.current.addEventListener("scroll", handleScroll);
		window.addEventListener("resize", handleWinResize);
		return () => {
			main.current.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleWinResize);
		};
	}, []);

	function scrollToTop() {
		main.current.scrollTo({ top: 0, behavior: "smooth" });
	}

	return (
		<>
			<Header />
			<main className="relative max-w-[1178px]  mx-auto bg-[] h-screen flex items-center justify-end dark:bg-[#090040]">
				<scrollYContext.Provider value={{ scrollY, innerWidth }}>
					<Aside />
					<section
						ref={main}
						className="max-md:w-screen w-[70%] pb-10 h-full  overflow-y-auto scroll-smooth relative"
					>
						<Hero />
						<About />
						<Skills />
						<Education />
						<Work />
						<Contact />
						{innerWidth < 768 && <Footer />}
						{scrollY >= window.innerHeight && (
							<button
								id="scroll-btn"
								onClick={scrollToTop}
								className={`fixed bottom-[-105vh] animate-slideUp z-50 bg-transparent text-2xl w-12 aspect-square transition-all opacity-[0.9] hover:opacity-[1] ${
									innerWidth > 1190
										? "left-[50%] translate-x-[529px]"
										: "right-5"
								}`}
							>
								<i className="fa-solid fa-angle-up text-white absolute w-10 block aspect-square fa-cloud top-1/2 left-1/2 z-10  translate-x-[-50%] translate-y-[-38%]"></i>
								<i className="fa-solid fa-cloud text-[2.4rem] block aspect-square  text-orange-500  absolute top-0 left-0"></i>
							</button>
						)}
					</section>
				</scrollYContext.Provider>
			</main>
		</>
	);
}
