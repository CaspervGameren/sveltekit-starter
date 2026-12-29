<script lang="ts">
	import Usp from '#lib/components/Usp.svelte';

	type UspData = {
		id: number;
		heading: string;
		desc: string;
		icon?: string;
	};

	const uspData: UspData[] = [
		{
			id: 1,
			heading: 'TypeScript based template',
			desc: 'Leave JavaScript behind, implement type safety!',
			icon: 'icon-[devicon--typescript]'
		},
		{
			id: 2,
			heading: 'Testing out of the box',
			desc: 'Vitest & Playwright are pre-installed!',
			icon: 'icon-[devicon--playwright]'
		},
		{
			id: 3,
			heading: 'Built using Bun',
			desc: 'Unlease the power of Bun in this project!',
			icon: 'icon-[devicon--bun]'
		}
	];
</script>

<header class="flex h-120 w-full items-center justify-center">
	<div class="rounded-3xl [corner-shape:squircle]">
		<h1 class="text-5xl">Welcome to SvelteKit-Starter</h1>
	</div>
</header>

<main class="flex min-h-fit w-full flex-col justify-start text-base">
	<section class="mx-auto grid w-[80dvw] grid-cols-1 gap-4 text-left md:w-[60dvw] md:grid-cols-3">
		{#each uspData as { id, ...usp } (id)}
			<Usp {id} {...usp} />
		{/each}
	</section>

	<section class="mx-auto flex w-[80dvw] flex-col items-stretch gap-4 text-left md:w-[60dvw]">
		<div class="card">
			<h2>TypeScript based template</h2>
			<p>Leave JavaScript behind, implement type safety</p>
		</div>
		<div class="card">
			<h2>Built in test functionality</h2>
			<p>Vitest & Playwright are pre installed!</p>
		</div>
		<div class="card">
			<h2>Built using Bun</h2>
			<p>Bun quickly installs and builds content within this project!</p>
		</div>
	</section>
</main>

<footer>
	<div class="p-2 text-center text-2xl">
		Made by: <a href="https://caspervg.com" target="_blank" class="text-brand-muted">
			<strong>Casper van Gameren</strong>
		</a>
	</div>
</footer>
