<script lang="ts">
    import { slide } from 'svelte/transition';
    import ListRow from './listrow.svelte'; // self-import for recursion

    type Item = {
        label: string;
        href?: string;
        note?: string;
        noteClass?: string;
        items?: Item[];
    };

    let { label, href = '', note = '', noteClass = '', items = [], depth = 0 }: Item & { depth?: number } = $props();

    let open = $state(false);

    // full class strings so Tailwind can detect them
    const markers = ['list-disc', 'list-[circle]', 'list-[square]'];
</script>

<li>
    <div class="flex justify-between p-2 duration-500 hover:duration-0 hover:bg-slate-100 dark:hover:bg-zinc-800">
        {#if items.length}
            <div>
                <div class="inline-block transition-transform duration-200 {open ? 'rotate-90' : ''}">></div>
                <button
                    onclick={() => (open = !open)}
                    aria-expanded={open}
                    class="hover:underline hover:cursor-pointer text-left"
                >
                    {label}
                </button>
            </div>
        {:else}
            <a {href} target={depth > 0 ? '_blank' : undefined} rel={depth > 0 ? 'noopener' : undefined} class="hover:underline">{label}</a>
        {/if}
        {#if note}
            <time class="text-slate-500 dark:text-zinc-400 text-sm leading-relaxed {noteClass}">{note}</time>
        {/if}
    </div>

    {#if open && items.length}
        <ul
            transition:slide={{ duration: 200 }}
            class="{markers[Math.min(depth + 1, markers.length - 1)]} pl-5 marker:text-slate-400 dark:marker:text-zinc-500"
        >
            {#each items as item (item.label)}
                <ListRow {...item} depth={depth + 1} />
            {/each}
        </ul>
    {/if}
</li>