<script lang="ts">
  import { getCupLeaderboards, tracks, cupFromTrack, getTrackLeaderboard, getUser } from './utils';
  import { mode, category, cups } from './utils';
  import type { Record, Track, Cup, Category, TrackLeaderboard, User } from './models';

  let selectedMode = mode[0].name;
  let selectedCategory: Category = category[0];
  let selectedTrack: Track = tracks[0];

  let leaderboard: TrackLeaderboard = { track: tracks[0], records: [] };
  let loading = false;
  let error: string | null = null;

  async function loadLeaderboard() {
    loading = true;
    error = null;
    try {
      leaderboard = await getTrackLeaderboard(selectedTrack.slug, selectedCategory.slug, selectedMode);
    } catch (err) {
      error = err instanceof Error ? err.message : 'Unknown error';
    } finally {
      loading = false;
    }
  }

  function formatTime(time: string): string {
    let date = time.split(" ")[0].split("-");
    return `${date[2]}/${date[1]}/${date[0]}`;
  }
</script>

<main>
  <h1>Quick Top10</h1>

  <div class="search">
    <label for="mode">Mode</label>
    <label for="category">Category</label>
    <label for="track">Track</label>

    <select id="mode" bind:value={selectedMode} class="dropdown">
      {#each mode as m}
        <option value={m.slug}>{m.name}</option>
      {/each}
    </select>

    <select id="category" bind:value={selectedCategory} class="dropdown">
      {#each category as c}
        <option value={c}>{c.name}</option>
      {/each}
    </select>

    <select id="track" bind:value={selectedTrack} class="dropdown">
      {#each tracks as t}
        <option value={t}>{t.name}</option>
      {/each}
    </select>

  
    <button type="button" id="search-btn" on:click={loadLeaderboard}>Search</button>
  </div>

  <table class="leaderboard">
    <thead>
      <tr>
        <th>Rank</th>
        <th>Player</th>
        <th>Time</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {#if loading}
        <tr><td colspan="4">Loading...</td></tr>
      {:else if error}
        <tr><td colspan="4">Error: {error}</td></tr>
      {:else if leaderboard.records.length === 0}
        <tr><td colspan="4">No records found.</td></tr>
      {:else}
        {#each leaderboard.records as record, index}
          <tr>
            <td>{index + 1}</td>
            <td>
              {#await getUser(record.user_id)}{:then u}
              {u.username}
              {/await}
            </td>
            <td>{(record.time_ms / 1000).toFixed(3)}</td>
            <td>{formatTime(record.submitted_at)}</td>
          </tr>
        {/each}
      {/if}
    </tbody>
  </table>
</main>


<style>
  main {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .leaderboard {
    background-color: #333;
    border-collapse: separate;
    border-spacing: 0;
    border-radius: 1rem;
    border: 1px solid #000;
    overflow: hidden;
    table-layout: fixed;
    width: 100%;
    max-width: 700px;
  }

  .search {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr auto;
    grid-template-rows: auto auto;
    gap: 0.5rem 1rem;
    margin-bottom: 1rem;
    width: 100%;
    max-width: 650px;
  }

  .search label {
    color: #f5f5dc;
  }

  #search-btn {
    grid-row: 1 / span 2;
    grid-column: 4;
    align-self: end;
  }

  th,
  td {
    padding: 1rem;
    border-bottom: 1px solid #555;
    border-right: 1px solid #555;
    text-align: center;
    color: #f5f5dc;
  }

  tr:last-child td {
    border-bottom: none;
  }

  th:last-child,
  td:last-child {
    border-right: none;
  }

  .dropdown, button {
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;

    color: #f5f5dc;

    padding: 0.6rem 2.5rem 0.6rem 0.75rem;
    border: 1px solid #aaa;
    border-radius: 0.5rem;

    font-size: 1rem;
    cursor: pointer;
  }

  .dropdown {
    background-color: #414141;
  }

  button {
    background-color: #313131;
  }
</style>
