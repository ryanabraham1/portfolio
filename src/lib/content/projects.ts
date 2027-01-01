import safelock from '$lib/assets/projects/safelock.webp';
import frcsim3d from '$lib/assets/projects/frc-3d-sim.webp';
import mayhem from '$lib/assets/projects/mayhem.webp';
import orionvision from '$lib/assets/projects/orion-vision.webp';
import autoscout from '$lib/assets/projects/frc-auto-scout.webp';
import teamapps from '$lib/assets/projects/3256-apps.webp';
import batterymonitor from '$lib/assets/projects/battery-monitor.webp';
import darkroom from '$lib/assets/projects/darkroom.webp';
import frcrlsim from '$lib/assets/projects/frc-rl-sim.webp';
import picklistvoter from '$lib/assets/projects/picklistvoter.png';
import robotichand from '$lib/assets/projects/robotichand.png';
import coursegen from '$lib/assets/projects/mateohacks.png';
import facialdetection from '$lib/assets/projects/facialdetection.png';
import snowshot from '$lib/assets/projects/snowshot.jpg';
import lsr_drone from '$lib/assets/projects/lsr_drone.png';
import freepython from '$lib/assets/projects/freepython.png';
import emotiondetection from '$lib/assets/projects/emotiondetection.png';
import siameseclassification from '$lib/assets/projects/siameseclassification.png';
import oneshotclassifier from '$lib/assets/projects/oneshotclassifier.png';

// TODO: Use vite glob import to import all images from a folder and select them based on their name
// const gallery = Object.values(import.meta.glob('@assets/asso/*.{png,jpg,jpeg,PNG,JPEG}', { eager: true, as: 'url' }))

export type ProgrammingLanguage = {
	name: string;
	color: string;
};

export type Project = {
	logo: string;
	title: string;
	description: string;
	gitHubUrl?: string;
	projectUrl?: string;
	languages: ProgrammingLanguage[];
	license: string;
	year: string;
};

const projects: Project[] = [
	{
		logo: safelock,
		title: 'SafeLock',
		description:
			'A fingerprint-activated trigger lock I cofounded. A leadscrew clamps it around the trigger guard, a servo locks it in place, and a companion iPhone app handles remote control. I lead the software and worked on the PCB. 2nd place at SVYEP and 3rd at BlueOcean.',
		projectUrl: 'https://thesafelock.org',
		year: '2025',
		license: 'None',
		languages: [
			{
				name: 'Python',
				color: 'text-yellow-400'
			},
			{
				name: 'Swift',
				color: 'text-orange-500'
			}
		]
	},
	{
		logo: frcsim3d,
		title: 'FRC 3D Sim',
		description:
			'A 3D FIRST Robotics Competition simulator that runs in the browser. Drive the 2024, 2025 and 2026 games solo against AI robots or in multiplayer rooms of up to 6 drivers.',
		gitHubUrl: 'https://github.com/ryanabraham1/frc-3d-sim',
		projectUrl: 'https://frc-3d-sim.vercel.app',
		year: '2026',
		license: 'None',
		languages: [
			{
				name: 'TypeScript',
				color: 'text-blue-500'
			}
		]
	},
	{
		logo: mayhem,
		title: 'Mayhem',
		description:
			'A workspace for reviewing FRC robot code written by coding agents: see what a branch changes on the robot, build autonomous routines, inspect state machines and analyze match logs.',
		gitHubUrl: 'https://github.com/ryanabraham1/Mayhem',
		year: '2026',
		license: 'None',
		languages: [
			{
				name: 'TypeScript',
				color: 'text-blue-500'
			},
			{
				name: 'C++',
				color: 'text-pink-500'
			}
		]
	},
	{
		logo: orionvision,
		title: 'Orion Vision',
		description:
			'High-frame-rate AprilTag localization for FRC robots. In desktop benchmarks it finds tags in a full 1600x1200 frame up to 33x faster than the standard AprilTag 3 library. Pre-release.',
		gitHubUrl: 'https://github.com/ryanabraham1/orion-vision',
		year: '2026',
		license: 'MIT',
		languages: [
			{
				name: 'C++',
				color: 'text-pink-500'
			}
		]
	},
	{
		logo: autoscout,
		title: 'FRC Auto-Scout',
		description:
			'Scouts FRC matches from broadcast video. It detects and tracks every robot with YOLO, follows the game pieces they launch, and estimates what each team scored.',
		gitHubUrl: 'https://github.com/ryanabraham1/frc-auto-scout',
		year: '2026',
		license: 'None',
		languages: [
			{
				name: 'Python',
				color: 'text-yellow-400'
			},
			{
				name: 'JavaScript',
				color: 'text-yellow-300'
			}
		]
	},
	{
		logo: teamapps,
		title: 'Team 3256 Apps',
		description:
			'The web apps my FRC team runs on: offline-first match scouting, attendance, and shop tools for batteries, stock, fabrication and the pit.',
		gitHubUrl: 'https://github.com/ryanabraham1/3256-apps',
		projectUrl: 'https://scouting-3256.vercel.app',
		year: '2026',
		license: 'None',
		languages: [
			{
				name: 'TypeScript',
				color: 'text-blue-500'
			}
		]
	},
	{
		logo: batterymonitor,
		title: 'FRC Battery Monitor',
		description:
			'A custom ESP32-S3 board that sits between a charger and a robot battery, measures internal resistance with a pulse load and reports to a pit hub over CAN. Designed, not yet built.',
		gitHubUrl: 'https://github.com/ryanabraham1/battery-monitor',
		year: '2026',
		license: 'None',
		languages: [
			{
				name: 'KiCad',
				color: 'text-blue-800'
			},
			{
				name: 'C++',
				color: 'text-pink-500'
			},
			{
				name: 'Python',
				color: 'text-yellow-400'
			}
		]
	},
	{
		logo: darkroom,
		title: 'Darkroom',
		description:
			'A photo and video editor for the browser with physically modelled film simulation. Built on a fork of the open source Fotufilm engine, with 11 more films added. Needs WebGPU.',
		gitHubUrl: 'https://github.com/ryanabraham1/film-darkroom',
		projectUrl: 'https://ryanabraham1.github.io/film-darkroom/',
		year: '2026',
		license: 'Apache 2.0',
		languages: [
			{
				name: 'C++',
				color: 'text-pink-500'
			},
			{
				name: 'JavaScript',
				color: 'text-yellow-300'
			}
		]
	},
	{
		logo: frcrlsim,
		title: 'FRC RL Sim',
		description:
			'A 2D FRC simulator where reinforcement learning agents play 3v3 against themselves while robot designs evolve alongside them, to find winning strategies before a season starts.',
		gitHubUrl: 'https://github.com/ryanabraham1/frc-rl-sim',
		year: '2026',
		license: 'None',
		languages: [
			{
				name: 'Python',
				color: 'text-yellow-400'
			}
		]
	},
	{
		logo: picklistvoter,
		title: 'Picklist Voter',
		description:
			"A voting system for Team 3256 that allows users to vote for what they think the team's picklist should be",
		projectUrl: 'https://picklist-voter-v2.vercel.app/',
		gitHubUrl: 'https://github.com/Team3256/PicklistVoterV2',
		year: '2024',
		license: 'GPLv3',
		languages: [
			{
				name: 'Svelte',
				color: 'text-orange-400'
			}
		]
	},
	{
		logo: robotichand,
		title: 'Robotic Hand',
		description:
			'My science fair project from 8th grade. A robotic hand using arduino and five servos.',
		year: '2023',
		license: 'None',
		languages: [
			{
				name: 'C',
				color: 'text-blue-400'
			}
		]
	},
	{
		logo: coursegen,
		title: 'CourseGen',
		description:
			'A react app for generating courses for a certain topic. Was made in MateoHacks 2024 (won 2nd place).',
		gitHubUrl: 'https://github.com/nikrp/client',
		year: '2024',
		license: 'None',
		languages: [
			{
				name: 'React',
				color: 'text-blue-200'
			},
			{
				name: 'Python',
				color: 'text-yellow-400'
			}
		]
	},
	{
		logo: facialdetection,
		title: 'Facial Detection',
		description: 'A Tensorflow CNN model for detecting human faces. Uses VGG16. ',
		gitHubUrl: 'https://github.com/chaoticthegreat/FacialDetection/',
		year: '2024',
		license: 'None',
		languages: [
			{
				name: 'Python',
				color: 'text-yellow-400'
			}
		]
	},
	{
		logo: snowshot,
		title: 'SnowShot',
		description:
			'A vision system for Orin Nanos to detect apriltags and run object detection models accelerated with CUDA',
		gitHubUrl: 'https://github.com/chaoticthegreat/SnowShot',
		year: '2024',
		license: 'MIT',
		languages: [
			{
				name: 'Python',
				color: 'text-yellow-400'
			}
		]
	},
	{
		logo: lsr_drone,
		title: 'LSR Drone PCB',
		description: 'KiCad PCB files for a drone prototype for Little Sparks Robotics',
		gitHubUrl: 'https://github.com/chaoticthegreat/LSR-drone',
		year: '2024',
		license: 'MIT',
		languages: [
			{
				name: 'KiCad',
				color: 'text-blue-800'
			}
		]
	},
	{
		logo: freepython,
		title: 'Free Python For Kids Website',
		description: 'The website for my summer outreach: free python for kids',
		gitHubUrl: 'https://github.com/chaoticthegreat/FreeClassWebsite',
		projectUrl: 'https://freepython.ryanabraham.org/',
		year: '2024',
		license: 'None',
		languages: [
			{
				name: 'Svelte',
				color: 'text-orange-400'
			}
		]
	},
	{
		logo: emotiondetection,
		title: 'Emotion Detection Tensorflow Model',
		description:
			'A tensorflow model for detection emotions such as happiness, sadness, anger, and fear',
		gitHubUrl: 'https://github.com/chaoticthegreat/EmotionDetection',
		year: '2024',
		license: 'None',
		languages: [
			{
				name: 'Python',
				color: 'text-yellow-400'
			}
		]
	},
	{
		logo: siameseclassification,
		title: 'Siamese Facial Classifier',
		description:
			'A tensorflow model that can classify faces using the siamese classification model.',
		gitHubUrl: 'https://github.com/chaoticthegreat/SiameseClassification',
		year: '2024',
		license: 'None',
		languages: [
			{
				name: 'Python',
				color: 'text-yellow-400'
			}
		]
	},
	{
		logo: oneshotclassifier,
		title: 'One Shot Object Detector',
		description:
			'A tool to augment objects on to random backgrounds so that an YOLO model can be trained to detect it.',
		gitHubUrl: 'https://github.com/chaoticthegreat/OneShotDetection',
		year: '2024',
		license: 'MIT',
		languages: [
			{
				name: 'Python',
				color: 'text-yellow-400'
			}
		]
	}
];

export default projects;
