<script lang="ts"> 
  import moment from "moment";
  let { data } = $props();
  const Content = $derived(data.content);
</script>

<svelte:head>
  <title>{data.meta.title}</title>
  <meta name="description" content={data.meta.description} />
</svelte:head>
<div class="mb-6"><a href="/" class="hover:underline"> ﹤ Back </a></div>
<article class="prose prose-zinc dark:prose-invert max-w-none">
  <h1>{data.meta.title}</h1>
  <em>{data.meta.subtitle}</em>
  <div class="mt-4">Uploaded on {moment(data.meta.date).add(1,'d').format("dddd, MMMM Do YYYY")}</div>
  <hr />
  <Content />
</article>