<script lang="ts">
	import { SiteHeader } from '$lib/components/site';
	import { fade, fly } from 'svelte/transition';
	import { onMount } from 'svelte';

	export let data;

	// Array of all the uploaded photos
	const images = [
		// Hawaii 2026
		{
			src: '/photos/hawaii-2026/IMG_5321.jpg',
			alt: 'Weathered wooden barn overgrown with vines',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_5454.jpg',
			alt: 'Lit pavilion reflected in dark water at night',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_5575.jpg',
			alt: 'River winding through a lush valley below green cliffs',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_5592.jpg',
			alt: 'Horses grazing in a green field beside a palm tree',
			width: 2560,
			height: 1710
		},
		{
			src: '/photos/hawaii-2026/IMG_5660.jpg',
			alt: 'Twin waterfalls framed by dark tree trunks',
			width: 2560,
			height: 1710
		},
		{
			src: '/photos/hawaii-2026/IMG_5752.jpg',
			alt: 'Hale O Kalo sign in front of steep green valley walls',
			width: 2560,
			height: 1710
		},
		{
			src: '/photos/hawaii-2026/IMG_5845.jpg',
			alt: 'Brown and white foal beside a car',
			width: 2560,
			height: 1710
		},
		{
			src: '/photos/hawaii-2026/IMG_5920.jpg',
			alt: 'Sea cliffs and surf along a deep blue bay',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_5930.jpg',
			alt: 'Muscovy duck resting in the shade',
			width: 2560,
			height: 1710
		},
		{
			src: '/photos/hawaii-2026/IMG_5957.jpg',
			alt: 'Stream rushing through dense tropical plants',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_5965.jpg',
			alt: 'Paved path with a railing through the rainforest',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_5971.jpg',
			alt: 'Tall waterfall dropping into a forested gorge',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6037.jpg',
			alt: 'Waterfall pouring into a pool surrounded by trees',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6079.jpg',
			alt: 'Sunset over an open highway',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6142.jpg',
			alt: 'Sea turtle resting on a black sand beach',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6234.jpg',
			alt: 'Golden grass and black cliffs above the ocean',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6268.jpg',
			alt: 'Volcano releasing a plume of smoke under dramatic clouds',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6278.jpg',
			alt: 'Mist drifting over a volcanic crater floor',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6297.jpg',
			alt: 'Nene goose on black volcanic gravel',
			width: 2560,
			height: 1710
		},
		{
			src: '/photos/hawaii-2026/IMG_6346.jpg',
			alt: 'Glowing lights along an empty lava tube',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6389.jpg',
			alt: 'Lava glow through haze behind a silhouetted tree',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6419.jpg',
			alt: 'Lava glowing in the darkness',
			width: 2560,
			height: 1711
		},
		{
			src: '/photos/hawaii-2026/IMG_6463.jpg',
			alt: 'Ocean sunset with silhouetted palm trees',
			width: 2560,
			height: 1710
		},
		// Earlier work
		{ src: '/photos/IMG_0776.JPEG', alt: 'Photography', width: 6022, height: 4024 },
		{ src: '/photos/IMG_3248.JPG', alt: 'Photography', width: 6000, height: 4000 },
		{ src: '/photos/IMG_0973_01.jpg', alt: 'Photography', width: 4024, height: 6022 },
		{ src: '/photos/IMG_3114.JPG', alt: 'Photography', width: 6000, height: 4000 },
		{ src: '/photos/IMG_1053.jpg', alt: 'Photography', width: 6022, height: 4024 },
		{ src: '/photos/IMG_2887.JPG', alt: 'Photography', width: 4000, height: 6000 },
		{ src: '/photos/IMG_1188.JPEG', alt: 'Photography', width: 6022, height: 4024 },
		{ src: '/photos/IMG_2025.JPG', alt: 'Photography', width: 4000, height: 6000 },
		{ src: '/photos/IMG_3028.JPG', alt: 'Photography', width: 4000, height: 6000 },
		{ src: '/photos/IMG_2074.JPG', alt: 'Photography', width: 6000, height: 4000 },
		{ src: '/photos/IMG_2120.JPG', alt: 'Photography', width: 6000, height: 4000 },
		{ src: '/photos/IMG_3132.JPG', alt: 'Photography', width: 4000, height: 6000 },
		{ src: '/photos/IMG_2257.JPG', alt: 'Photography', width: 6000, height: 4000 },
		{ src: '/photos/IMG_2311.JPG', alt: 'Photography', width: 1080, height: 1620 },
		{ src: '/photos/IMG_0788.JPEG', alt: 'Photography', width: 4004, height: 4958 },
		{ src: '/photos/IMG_3020.JPG', alt: 'Photography', width: 6000, height: 4000 },
		{ src: '/photos/IMG_3105.JPG', alt: 'Photography', width: 4000, height: 6000 },
		{ src: '/photos/IMG_3283.JPG', alt: 'Photography', width: 4000, height: 6000 }
	];

	let mounted = false;
	let selectedImage: string | null = null;

	onMount(() => {
		mounted = true;

		// Handle escape key to close lightbox
		const handleKeydown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') selectedImage = null;
		};
		window.addEventListener('keydown', handleKeydown);
		return () => window.removeEventListener('keydown', handleKeydown);
	});
</script>

<SiteHeader title={data.title} subTitle={data.subTitle}>
	<p class="text-center text-sm text-green-700 dark:text-green-400">
		Capturing moments through my lens.
	</p>
</SiteHeader>

<section class="container mx-auto mb-16 px-4 py-8">
	{#if mounted}
		<div class="columns-1 gap-6 md:columns-2">
			{#each images as image, i}
				<button
					class="group relative mb-6 block w-full break-inside-avoid overflow-hidden rounded-xl bg-muted shadow-md transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
					in:fly={{ y: 50, duration: 500, delay: Math.min(i, 10) * 50 }}
					on:click={() => (selectedImage = image.src)}
				>
					<img
						src={image.src}
						alt={image.alt}
						width={image.width}
						height={image.height}
						class="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
						loading="lazy"
					/>
					<!-- Subtle overlay on hover -->
					<div
						class="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10"
					></div>
				</button>
			{/each}
		</div>
	{/if}
</section>

<!-- Lightbox Modal -->
{#if selectedImage}
	<!-- svelte-ignore a11y-click-events-have-key-events -->
	<!-- svelte-ignore a11y-no-static-element-interactions -->
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm md:p-8"
		in:fade={{ duration: 200 }}
		out:fade={{ duration: 200 }}
		on:click={() => (selectedImage = null)}
	>
		<div class="relative flex h-full max-h-full w-full max-w-7xl items-center justify-center">
			<!-- svelte-ignore a11y-click-events-have-key-events -->
			<!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
			<img
				src={selectedImage}
				alt="Enlarged view"
				class="max-h-full max-w-full rounded-md object-contain shadow-2xl"
				in:fly={{ y: 20, duration: 300, delay: 100 }}
				on:click|stopPropagation
			/>
			<button
				class="absolute right-0 top-0 rounded-full bg-background/50 p-2 text-foreground/50 backdrop-blur-md transition-all hover:bg-background hover:text-foreground md:-right-4 md:-top-4"
				on:click={() => (selectedImage = null)}
				aria-label="Close lightbox"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<line x1="18" y1="6" x2="6" y2="18"></line>
					<line x1="6" y1="6" x2="18" y2="18"></line>
				</svg>
			</button>
		</div>
	</div>
{/if}
