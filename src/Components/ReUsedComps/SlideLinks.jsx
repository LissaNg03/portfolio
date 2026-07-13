/** @format */

import React from "react";
import LocalAPI from "../..";

const { SocialLinks } = LocalAPI();
export function SlideLinks() {
	return (
		<div className="relative p-1 bg-transparent">
			<div className="absolute dark:dark-left-fade left-fade top-0 left-0 w-10 h-full bg-red-500 z-[999999999999] cursor-pointer"></div>
			<div className="overallSlideCont">
				<div className="slideConts">
					{SocialLinks.map((el, i) => {
						return (
							<a key={i} className="text-lg" href={el.link}>
								<i className={el.iconClassName}></i>
							</a>
						);
					})}
				</div>
				<div className="slideConts">
					{SocialLinks.map((el, i) => {
						return (
							<a key={i} className="text-lg" href={el.link}>
								<i className={el.iconClassName}></i>
							</a>
						);
					})}
				</div>
			</div>
			<div className="absolute top-0 dark:dark-right-fade right-fade max-mobS:left-[calc(100%-130px)] left-[calc(100%-160px)] max-mobS:right-[32%] lg:right-[50%] w-10 h-full bg-red-500 z-[999999999999] xl:left-[calc(50%-45px)] cursor-pointer"></div>
		</div>
	);
}

export function StaticLinks() {
	return (
		<div className="flex-col staticLink-cont items-start justify-start w-full ">
			<h3 className="mx-auto text-center mb">Socials:</h3>
			{SocialLinks.map((el, i) => {
				return (
					<h3 className="mb-2 text-2xl" style={{ color: el.color }} key={i}>
						<a className="text-2xl " key={i} href={el.link}>
							<i
								className={`${el.iconClassName} dark:text-white text-2xl `}
							></i>
							<span className="ml-2 text-lg dark:text-white ">
								{el.platformName}
							</span>
						</a>
					</h3>
				);
			})}
		</div>
	);
}
