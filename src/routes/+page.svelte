<script>
    import Ticker from '$lib/ticker.svelte';
    import Listrow from '#lib/listrow.svelte';
    import moment from 'moment';
    import profile from '#lib/assets/me.jpeg';
    import nightProfile from '#lib/assets/night.png';
    import { theme } from '$lib/theme.svelte';
    import { onMount } from 'svelte';

    let { data } = $props()
    let leftCol = $state(0);

    let ready = $state(false);

    onMount(() => {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                ready = true;
            });
        });
    });

    const files = import.meta.glob('/src/lib/assets/physics/**/*.pdf', {
        query: '?url',
        import: 'default',
        eager: true
    });

    const prefix = '/src/lib/assets/physics/';
    const pretty = (s) => s.replace(/\.md$/i, '').replace(/[_-]+/g, ' ');
    const byLabel = (a, b) => a.label.localeCompare(b.label, undefined, { numeric: true });
    
    const archive = [
        {
            label: "8ValuesCalculator",
            href: "https://radicalspace.github.io/8valuescalculator/",
            note:"2022"
        },
        {
            label: "STVSimulator",
            href: "https://radicalspace.github.io/stv-simulator/",
            note:"2022"
        },
    ];


    const root = { children: new Map(), files: [] };
    for (const [path, url] of Object.entries(files)) {
        const parts = path.slice(prefix.length).split('/');
        const file = parts.pop();
        let node = root;
        for (const dir of parts) {
            if (!node.children.has(dir)) node.children.set(dir, { children: new Map(), files: [] });
            node = node.children.get(dir);
        }
        node.files.push({ label: pretty(file), href: url });
    }
    
    function toItems(node) {
        const folders = [...node.children].map(([name, child]) => ({
            label: pretty(name),
            items: toItems(child)
        }));
        return [...folders.sort(byLabel), ...node.files.sort(byLabel)];
    }

    const psets = toItems(root);
    
    const misc = [
        { href: '/notes/', label: 'Class notes', note: 'Rendered in markdown ★' },
        { label: 'Physics psets', note: 'From SRHS Physics Club', items: psets },
        { label: 'Archived projects', note: 'From 2022 and earlier', items:archive },
    ];
</script>

<svelte:head>
	<title>Home</title>
</svelte:head>

<div class="grid grid-cols-1 md:grid-cols-3 gap-12">
    <div class="md:col-span-2">
        <h1 class="text-3xl font-bold mb-6 mt-8">Leandros Dimitropoulos</h1>
        <p class="text-justify">Hello! I'm a 1st year undergraduate student at UC Berkeley studying Computer Science and Applied Mathematics. 
            My interests are broad, but are loosely centered around deep learning and systems engineering. If you would like to chat, please shoot me an email! :)</p>
        <div class="flex text-center border border-slate-200 dark:border-zinc-700 mt-4 p-2">
            <button onclick={()=>{leftCol=0}} class="flex-1 hover:cursor-pointer {leftCol==0 ? 'underline' : ''}">featured</button>
            <div class="flex-none text-slate-200 dark:text-zinc-600">/</div>
            <button onclick={()=>{leftCol=1}} class="flex-1 hover:cursor-pointer {leftCol==1 ? 'underline' : ''}">writings</button>
            <div class="flex-none text-slate-200 dark:text-zinc-600">/</div>
            <button onclick={()=>{leftCol=2}} class="flex-1 hover:cursor-pointer {leftCol==2 ? 'underline' : ''}">misc.</button>
        </div>
        {#if leftCol==0}
            <h2 class="text-2xl font-bold mb-4 mt-6">Projects</h2>
            <ul>
                <Listrow href='https://github.com/radicalspace/nba2vec' label='nba2vec' note='Mapping NBA Playstyles w/ Attention'></Listrow>
            </ul>
        {:else if leftCol==1}
            <h2 class="text-2xl font-bold mb-4 mt-6">Posts</h2>
            <ul>
                {#each data.posts as post (post.slug)}
                    <Listrow href='/blog/{post.slug}' label={post.title} note={moment(post.date).add(1,'d').format("MM-DD-YYYY")}></Listrow>

                {/each}
            </ul>
        {:else}
            <h2 class="text-2xl font-bold mb-4 mt-6">Misc.  </h2>
            <ul>
                {#each misc as item (item.label)}
                    <Listrow href={item.href} note={item.note} label={item.label} items={item.items}></Listrow>
                {/each}
            </ul>
        {/if}
    </div>
    <div class="md:col-span-1 space-y-4">
        <div class="overflow-hidden border border-slate-200 dark:border-zinc-700">
            <div
                class="flex {ready ? 'transition-transform duration-500 ease-in-out' : ''}"
                style:transform="translateX({theme.night ? -100 : 0}%)"
            >
                <img src={profile} alt="Me!" class="w-full shrink-0" />
                <img src={nightProfile} alt="Me at night" class="w-full shrink-0" />
            </div>
        </div>       
        <div class="text-sm mb-2 text-slate-600 dark:text-zinc-400 font-light">
            leandros [at] berkeley [dot] edu
        </div>
        <h3 class="font-bold text-lg mb-2">Changelog</h3>
        <div class="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
            <Ticker states={["      ( °ヮ° )  ","    ∘ ( °ヮ° )  ","  ∘ ∘ ( °ヮ° )  ","∘ ∘ ∘ ( °ヮ° )  ","∘ ∘ ∘ ( °ヮ° ) ?"]} />
            <p>Still working on this website!!</p>
            <p>-- 12/21/26</p>
        </div>
    </div>
</div>