<script lang="ts">
	let {
		id,
		heading,
		desc,
		icon
	}: {
		id: number;
		heading: string;
		desc: string;
		icon?: string;
	} = $props();
</script>

<article id={`usp-${id}`} class="grid grid-cols-1 grid-rows-3 justify-items-center">
	<!-- Icon -->
	{#if icon}
		<span class={['size-10 justify-self-center', icon]}></span>
	{/if}
	<h2>{heading}</h2>
	<p>{desc}</p>
	<!-- h2 -->
	<!-- p -->
</article>
