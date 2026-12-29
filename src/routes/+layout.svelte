<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Home | SvelteKit-Starter</title>
	<meta name="description" content="A lightweight starter for SvelteKit projects." />
</svelte:head>

<div class="bg-paper-dark">
	{@render children()}
</div>
