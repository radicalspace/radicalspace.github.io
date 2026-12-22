<script lang="ts">
	import './layout.css';
	import day from '#lib/assets/me.jpeg';
	import night from '#lib/assets/night.png';
	import type { LayoutProps } from './$types';
	import 'katex/dist/katex.min.css';
	import { theme } from '$lib/theme.svelte';

	let { children }: LayoutProps = $props();

	$effect(() => {
		document.documentElement.classList.toggle('dark', theme.night);
	});
</script>

<svelte:head>
	<link rel="icon" href={theme.night ? night : day} />
</svelte:head>

<div class="font-hacker min-h-screen bg-white text-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
	<button onclick={() => (theme.night = !theme.night)} class="hover:cursor-pointer hover:underline p-6">
		{#if theme.night}
			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
				<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
			</svg>
		{:else}
			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
				<path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
			</svg>
		{/if}

	</button>
	<div class="max-w-3xl mx-auto px-6 py-6 md:px-12 md:py-12">
		{@render children()}
		<div class="border-t border-slate-200 dark:border-zinc-700 mt-6 pt-6 text-sm text-slate-500 dark:text-zinc-400 flex justify-between">
			<div>Made with <a href="https://svelte.dev" target="_blank" class="hover:underline decoration-orange-300 decoration-2">Svelte!</a></div>
			<div class="flex">
				<a class="mr-4 hover:underline decoration-slate-500" href="https://github.com/radicalspace">Github</a>
				<a class="hover:underline decoration-slate-500" href="https://linkedin.com/in/ldimitrop">LinkedIn</a>
			</div>
		</div>
	</div>
</div>