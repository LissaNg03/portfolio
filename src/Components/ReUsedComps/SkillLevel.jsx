/** @format */

import React from "react";

export default function SkillLevel({ skill }) {
	return (
		<div className="space-y-1 w-[50%] min-w-[100%] py-2">
			<div className="flex justify-between">
				<p className="">{skill.name}</p>
				<p className="" style={{ color: `${skill.color}` }}>
					{skill.level}%
				</p>
			</div>
			<div
				id="track"
				className="w-full h-2 rounded-lg  relative"
				style={{
					background: `linear-gradient(to right, ${skill.color} ${
						skill.level
					}%, #999 ${100 - skill.level}%)`,
				}}
			>
				<span
					className="w-4 h-4 bg-red-500 absolute  top-[50%] rounded-full transform translate-y-[-50%] translate-x-[-50%]"
					style={{
						left: `${skill.level}%`,
						backgroundColor: `${skill.color}`,
					}}
				></span>
			</div>
		</div>
	);
}
