/** @format */

import React from "react";

function LocalAPI() {
	const localAPI = {
		navLinks: ["home", "about", "skills", "education", "work", "contact"],
		skillsLevels: [
			{
				name: "HTML5",
				level: 99,
				color: "dodgerblue",
			},
			{
				name: "CSS3",
				level: 95,
				color: "red",
			},
			{
				name: "JavaScript",
				level: 92,
				color: "yellow",
			},
			{
				name: "React Js",
				level: 90,
				color: "purple",
			},
			{
				name: "Tailwind",
				level: 85,
				color: "green",
			},
			{
				name: "Framer Motion",
				level: 70,
				color: "orange",
			},
			{
				name: "SQL",
				level: 75,
				color: "rgb(235, 122, 52)",
			},
			{
				name: "Node Js & Express Js",
				level: 90,
				color: "violet",
			},
		],
		SocialLinks: [
			{
				link: "https://wa.me/27737127409",
				iconClassName: "fa-brands fa-whatsapp",
				platformName: "WhatsApp",
				color: "green",
			},
			{
				link: "https://www.tiktok.com/@lissa_ng03?lang=en",
				iconClassName: "fa-brands fa-tiktok",
				platformName: "TikTok",
				color: "black",
			},
			{
				link: "https://github.com/LissaNg03?tab=repositories",
				iconClassName: "fa-brands fa-github",
				platformName: "GitHub",
				color: "black",
			},
			{
				link: "https://www.linkedin.com/in/lisakhanya-ng-90109b26b/",
				iconClassName: "fa-brands fa-linkedin",
				platformName: "LinkedIn",
				color: "blue",
			},
		],
		EducationInfo: [
			{
				title: "DIPLOMA IN INFORMATION TECHNOLODY",
				info: "Nelson Mandela University (2025) - Currently pursuing my Diploma in IT (Software Dev) at NMU. As a second-year student, I'm building a strong foundation in programming, networks, with a focus on front-end technologies and fullstack development",
			},
			{
				title: "HIGH SCHOOL SECONDARY EDUCATION",
				info: "Lungiso High School, matriculated in (2023). My determination earned me a Bachelor's Pass, 3 distictions and 5 certificates of being a Top Achiever.",
			},
			{
				title: "SELF-TAUGHT DEVELOPER",
				info: "Outside of formal education, I’ve been consistently learning web development through online resources and building projects for practice on the side, and still learning and building. ",
			},
		],
		MyProjects: {
			beginner: [
				{
					name: "TAILOR SITE",
					link: "https://lissang03.github.io/QuizSiteByLissa/",
					backgroundImg: `${import.meta.env.BASE_URL}images/pexels-athena-2180883.jpg`,
				},
				{
					name: "GLINT SITE",
					link: "https://lissang03.github.io/QuizSiteByLissa/",
					backgroundImg: `${import.meta.env.BASE_URL}images/pexels-athena-2180883.jpg`,
				},
				{
					name: "QUIZ SITE",
					link: "https://lissang03.github.io/QuizSiteByLissa/",
					backgroundImg: `${import.meta.env.BASE_URL}images/QuizWebsite.png`,
				},
			],
			intermediate: [
				{
					name: "WEATHER APP",
					link: "https://lissang03.github.io/weather-app/",
					backgroundImg: `${import.meta.env.BASE_URL}images/weather-app.jpg`,
				},
				{
					name: "ECOMMERCE SITE",
					link: "https://lissang03.github.io/QuizSiteByLissa/",
					backgroundImg: `${import.meta.env.BASE_URL}images/pexels-athena-2180883.jpg`,
				},
				{
					name: "HOUSE DESIGNS",
					link: "https://architecturepreview.netlify.app",
					backgroundImg: `${import.meta.env.BASE_URL}images/architectural_preview.png`,
				},
			],
			expert: [
				{
					name: "WORLDQUIZ SITE",
					link: "https://lissang03.github.io/QuizSiteByLissa/",
					backgroundImg: `${import.meta.env.BASE_URL}images/pexels-athena-2180883.jpg`,
				},
				{
					name: "WORLDQUIZ SITE",
					link: "https://lissang03.github.io/QuizSiteByLissa/",
					backgroundImg: `${import.meta.env.BASE_URL}images/pexels-athena-2180883.jpg`,
				},
				// {
				// 	name: "NETFLIX CLONE",
				// 	link: "https://lissang03.github.io/netflix-clone/",
				// 	backgroundImg: `${import.meta.env.BASE_URL}images/netflix-clone.jpg`,
				// },
				{
					name: "INSTAGRAM CLONE",
					link: "https://lissang03.github.io/QuizSiteByLissa/",
					backgroundImg: `${import.meta.env.BASE_URL}images/pexels-athena-2180883.jpg`,
				},
			],
		},
	};

	return localAPI;
}

export default LocalAPI;
