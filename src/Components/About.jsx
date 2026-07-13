/** @format */

import React from "react";
import Button from "./ReUsedComps/Button";
import { useContext, useState, useEffect } from "react";

import { scrollYContext } from "../HomePage/Home";

export default function About() {
	const { scrollY, innerWidth } = useContext(scrollYContext);
	const [clients, setClients] = useState(0);
	const [cupsOfCoffee, setCupsOfCoffee] = useState(0);
	const [projects, setProjects] = useState(0);

	useEffect(() => {
		let clientsInterval, coffeeInterval, projectsInterval;

		function startIntervals() {
			clientsInterval = setInterval(() => {
				setClients((prev) => {
					if (prev < 38) return prev + 1;
					clearInterval(clientsInterval);
					return prev;
				});
			}, 10);

			coffeeInterval = setInterval(() => {
				setCupsOfCoffee((prev) => {
					if (prev < 208) return prev + 1;
					clearInterval(coffeeInterval);
					return prev;
				});
			}, 10);

			projectsInterval = setInterval(() => {
				setProjects((prev) => {
					if (prev < 98) return prev + 1;
					clearInterval(projectsInterval);
					return prev;
				});
			}, 10);
		}
		function clearIntervals() {
			setClients(0);
			setCupsOfCoffee(0);
			setProjects(0);
		}

		if (innerWidth <= 500) {
			if (scrollY >= 1190) {
				startIntervals();
			} else {
				clearIntervals();
			}
		} else if (innerWidth > 500) {
			if (scrollY >= 700) {
				startIntervals();
			} else {
				clearIntervals();
			}
		} else {
			clearIntervals();
		}

		return () => {
			clearInterval(clientsInterval);
			clearInterval(coffeeInterval);
			clearInterval(projectsInterval);
		};
	}, [scrollY]);

	return (
		<section
			id="about"
			className="flex flex-col items-start justify-center gap-4 p-10 tracking-wide h-fit max-mobL:min-h-screen max-mobL:h-fit max-mobL:p-5 min-h-fit overflow-x-clip"
		>
			<div className="mt-5 scroll-fade-up">
				<p className="text-orange-500">ABOUT ME</p>
				<h2 className="xl:text-[2rem] mt-5 text-2xl font-heading">WHO AM I?</h2>
			</div>
			<p className="xl:text-[1.3rem] scroll-fade-up mt-5">
				Hi, i’m Lisakhanya Ngwendu — a passionate front-end developer focused on
				crafting responsive, clean, and user-friendly web interfaces. Currently,
				i’m growing towards becoming a full-stack developer, but my strength
				lies in turning designs into real-world experiences on the front end.
			</p>
			<p className="xl:text-[1.3rem] scroll-fade-up mt-5">
				I'm always open to freelance work, collaborations, or any opportunity
				where I can contribute, learn, and build meaningful products, based in
				South Africa by the way.
			</p>
			<div className="flex items-start justify-between w-full gap-3 mt-5  h-fit max-mobL:flex-col">
				<div className="about-boxes scroll-fade-up  border-[dodgerblue] shadow-md">
					<i className="fa-solid fa-globe text-[dodgerblue] text-[3rem]"></i>
					<p className="xl:text-[1.5rem] text-xl dark:text-black">Websites</p>
				</div>
				<div className="border-red-500 scroll-fade-up  about-boxes">
					<i className="fa-solid fa-database text-[3rem] text-red-500"></i>
					<p className="xl:text-[1.5rem] dark:text-black text-xl ">Software</p>
				</div>
				<div className="border-purple-500 scroll-fade-up  about-boxes min-w-fit">
					<i className="fa-solid fa-mobile-screen-button text-[3rem] text-purple-500"></i>
					<p className="xl:text-[1.5rem] dark:text-black text-xl ">
						Application
					</p>
				</div>
			</div>
			<div className="w-full flex justify-around bg-red-500 items-center aspect-[16/5] scroll-fade-up p-5 font-Mono text-white max-sm:flex-col gap-3">
				<div className="text-center">
					<h1 className="text-[48px] ">{cupsOfCoffee}</h1>
					<p>CUPS OF COFFEE</p>
				</div>
				<div className="text-center">
					<h1 className="text-[48px] ">{projects}</h1>
					<p>PROJECTS</p>
				</div>
				<div className="text-center">
					<h1 className="text-[48px]">{clients}</h1>
					<p>CLIENTS</p>
				</div>
			</div>
		</section>
	);
}
