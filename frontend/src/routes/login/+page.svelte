<script lang="ts">
  import { page } from '$app/state';
  import { goto } from '$app/navigation';
  import type { ErrorBody } from '$lib/models';

  let username: string = '';
  let password: string = '';
  let errormsg: string = '';
  let hide = true;

  let from = page.url.searchParams.get('from');

  async function submit() {
    hide = false;

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (!response.ok) {
        const error = (await response.json()) as ErrorBody;
        errormsg = error.msg;
        return;
      }

      const { token } = await response.json();
      localStorage.setItem('token', token);

      goto('/me?from=login');
    } catch (e) {
      errormsg = 'Network error';
    } finally {
      hide = true;
    }
  }
</script>

<svelte:head>
  <title>Login</title>
</svelte:head>

<main>
  <h1 id="title">Login</h1>

  {#if from === 'signup'}
    <h3>Account created successfully! Please login once again with the same data as earlier.</h3><br>
  {/if}

  <div class="login">
    <form on:submit|preventDefault={submit}>
      <label for="username">Username:</label>
      <input
        type="text"
        bind:value={username}
        required
      />
      <br><br>
      <label for="password">Password:</label>
      <input
        type="password"
        bind:value={password}
        required
      />
      <br><br>
      <button type="submit">Login</button>
    </form>
    <p>{errormsg}</p>
    {#if !hide}
      <div class="loader"></div>
    {/if}
  </div>

</main>

<style>
  .loader {
    margin-left: auto;
    margin-right: auto;
    width: 1.5rem;
    padding: 0.5rem;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #aaa;
    --_m: 
      conic-gradient(#0000 30%, #000),
      linear-gradient(#000 0 0) content-box;
    -webkit-mask: var(--_m);
            mask: var(--_m);
    -webkit-mask-composite: source-out;
            mask-composite: subtract;
    animation: l3 1s infinite linear;
  }
  @keyframes l3 {to{transform: rotate(1turn)}}
</style>