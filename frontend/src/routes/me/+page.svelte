<script lang="ts">
  let username = $state();
  let id = $state();
  let role = $state();
  let created_at = $state();

  async function request() {
    const JWT = localStorage.getItem('token');
    const response = await fetch('/api/me', {
      headers: {
        Authorization: `Bearer ${JWT}`
      }
    });

    const json = await response.json();
    username = json.username;
    id = json.id;
    role = json.role;
    created_at = json.created_at;

    console.log(json)
  }
</script>

<svelte:head>
  <title>{username}</title>
</svelte:head>

{#await request()}
  <p>Loading...</p>
{/await}

<main>
  <h1 id="title">{username}</h1>

  <div class="profile">
    <p>Username: {username}</p>
    <p>ID: {id}</p>
    <p>Role: {role}</p>
    <p>Created at: {created_at}</p>
  </div>

</main>

<style>
</style>