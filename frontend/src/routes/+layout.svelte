<script lang="ts">
	import favicon from '$lib/assets/favicon.png';
  import NavBar from '$lib/NavBar.svelte';
  import '../app.css'

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<NavBar />

<style>
  @keyframes onPageLoad {
    0% {
      font-size: 0;
      transform: translateY(-100%);
    }
    100% {
      font-size: 3em;
      transform: translateY(0%);
    }
  }

  :global(body) {
    margin-top: 4rem;
    text-align: center;
  }

  :global(#title) {
    font-size: 3em;
    animation: 1s ease-out 0s 1 onPageLoad;
  }
</style>

{@render children()}
