import { MediaQuery } from 'svelte/reactivity';

const system = new MediaQuery('prefers-color-scheme: dark');
let override = $state<boolean | null>(null); // null = follow the system

export const theme = {
	get night() {
		return override ?? system.current;
	},
	set night(value: boolean) {
		override = value;
	}
};