import {
	Bot,
	School,
	FileCode,
	type Icon,
	Users,
	University,
	Church,
	Rocket,
	FileJson,
	Lock,
	BrainCircuit,
	GraduationCap
} from 'lucide-svelte';
import type { ComponentType } from 'svelte';

export type TimelineItem = {
	title: string;
	subTitle: string;
	icon: ComponentType<Icon>;
	startYear: number;
	endYear?: number;
};

const timeline: TimelineItem[] = [
	{
		title: 'VP of Engineering',
		subTitle: 'Warriorborgs 3256',
		icon: Bot,
		startYear: 2025
	},
	{
		title: 'Cofounder & Software Lead',
		subTitle: 'SafeLock - 2nd Place SVYEP, 3rd Place BlueOcean, 2x Diamond Semi-Finalist',
		icon: Lock,
		startYear: 2025
	},
	{
		title: 'Team Lead & Student',
		subTitle: 'UCSC COSMOS - Machine Learning',
		icon: BrainCircuit,
		startYear: 2025
	},
	{
		title: 'High School Student',
		subTitle: 'Valley Christian High School',
		icon: GraduationCap,
		startYear: 2023
	},
	{
		title: 'Software Developer',
		subTitle: 'Warriorborgs 3256',
		icon: Bot,
		startYear: 2023,
		endYear: 2024
	},
	{
		title: 'President/Software Lead',
		subTitle: 'Delta Robotics 21463',
		icon: Bot,
		startYear: 2022
	},
	{
		title: 'Software/Electrical R&D Lead/Instructor',
		subTitle: 'Little Sparks Robotics',
		icon: School,
		startYear: 2024
	},
	{
		title: 'CEO',
		subTitle: 'Free Python For Kids',
		icon: School,
		startYear: 2024
	},
	{
		title: 'Software Developer/Team Lead',
		subTitle: 'MateoHacks 2024 - 2nd Place',
		icon: FileCode,
		startYear: 2024,
		endYear: 2024
	},
	{
		title: 'Software Developer/Team Lead',
		subTitle: 'KhanLab Hackathon 2024',
		icon: FileCode,
		startYear: 2024,
		endYear: 2024
	},
	{
		title: 'Officer',
		subTitle: 'ROAR Club Valley Christian High School',
		icon: Users,
		startYear: 2024
	},
	{
		title: "Teacher's Assistant",
		subTitle: 'Junior High International Space Station Program',
		icon: Rocket,
		startYear: 2025
	},
	{
		title: "Teacher's Assistant",
		subTitle: 'High School International Space Station Program',
		icon: Rocket,
		startYear: 2025
	},
	{
		title: 'Instructor/Curriculum Developer',
		subTitle: 'Software Workshops for High School Students',
		icon: FileJson,
		startYear: 2025
	},
	{
		title: 'Vice President',
		subTitle: 'Software Development Club Valley Christian High School',
		icon: Users,
		startYear: 2024
	},
	{
		title: 'Audio/Visual Team',
		subTitle: 'Mar Thoma Church of Silicon Valley',
		icon: Church,
		startYear: 2024
	},
	{
		title: 'Website/Infrastructure Development Team',
		subTitle: 'Mar Thoma Church of Silicon Valley',
		icon: Church,
		startYear: 2024
	},
	{
		title: 'Mentor',
		subTitle: 'Cosmic Coders 30760',
		icon: University,
		startYear: 2024
	},
	{
		title: 'Software/Innovation Mentor',
		subTitle: 'Delta Rovers 57600',
		icon: University,
		startYear: 2024
	},
	{
		title: 'Mentor',
		subTitle: 'Cosmic Builders 30705',
		icon: University,
		startYear: 2024
	},
	{
		title: 'Instructor',
		subTitle: 'Alviso Yacht Club Summer Robotics',
		icon: School,
		startYear: 2024,
		endYear: 2024
	},
	{
		title: 'Crafts Teacher/Small Group Leader',
		subTitle: 'Scuba KidzCamp @ Westgate Church',
		icon: Church,
		startYear: 2024,
		endYear: 2024
	}
];

export default timeline;
