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
			<h2>Why use sveltekit-starter?</h2>
			<p>
				sveltekit-starter gives you an accesable and easy way to quickly develop your applications
				with, ofcourse svelte-kit. When using this template you can make use of a few built in
				features, to start off, run the following command using the terminal of your text editor of
				choice:
				<code>bun run setup</code>
				This will prompt you to make a few choices on which your application ca be built, such as TailwindCSS
				or SASS/SCSS, the choice is yours, more updates will roll out in the future!
			</p>
		</div>

		<div class="card">
			<h2>Open source & Licensing</h2>
			<p>
				I wish for sveltekit-starter to be accesable for everyone to use and learn. With the
				standard MIT LISENCE.md I solidify the fair use of this template. This template will be open
				for contributions in the future, where you can follow the guidelines defined in the .github
				folder.
			</p>
		</div>

		<div class="card">
			<h2>Expanding your horizons</h2>
			<p>
				sveltekit-starter was built with the intention of using it to replace the base of my
				portfolio and other sites I used, to keep them nice and clean. You can add any additions
				your project may require and feel free to build your own version on top of mine!
			</p>
		</div>

		<div class="card">
			<h2>AI Disclaimer</h2>
			<p>
				Codex along with OpenAI's DOT (personal assistant) were used during the making of this
				project. They were used to find documentation for me for everything I needed to learn to
				build it. Use AI at your own risk here, I have put a few simple rules in place using
				AGENTS.md this does not guarantee you can vibe code your way through your projects!
			</p>
		</div>

		<div class="card">
			<h2>Credits</h2>
			<p>
				Finding documentation needed to build this project: - OpenAI (Codex & DOT) Inspring me to
				start using this amazing Framework: - <a href="https://toonvb.com" target="_blank">Toon</a>
			</p>
		</div>
	</section>
</main>

<footer>
	<div class="p-8 mt-6 text-center text-xl bg-paper">
		Made by: <a href="https://caspervg.com" target="_blank" class="text-brand-muted">
			<strong>Casper van Gameren</strong>
		</a>
	</div>
</footer>
