<script lang="ts">
  import github from "./assets/github.svg";
  import discord from "./assets/discord.svg";
  import kingboo from "./assets/kingboo3.png";
</script>

<nav class="navbar">
  <ul class="nav-left">
    <li>
      <a href="/" class="logo" aria-label="Home">
        <img src={kingboo} alt="King Boo logo" />
      </a>
    </li>
  </ul>

  <ul class="nav-center">
    <li><a href="/leaderboards">Leaderboards</a></li>
    <li><a href="/new">Submit Record</a></li>
    <li><a href="/players">Players</a></li>
    <li><a href="/about">About</a></li>
    <li><a href="/login">Login</a></li>
  </ul>

  <ul class="nav-right">
    <li><a href="/me">Profile</a></li>
    <li>
      <a href="https://github.com/shxd10/averagefinish" aria-label="GitHub">
        <img src={github} alt="GitHub" />
      </a>
    </li>
    <li>
      <a href="/" aria-label="Discord">
        <img id="discord" src={discord} alt="Discord" />
      </a>
    </li>
  </ul>
</nav>

<style>
  .navbar {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 1000;

    width: 100%;
    height: 4rem;

    background-color: #333;

    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 0 0.5rem;
    box-sizing: border-box;
    border-bottom: 1px solid #000;
  }

  .nav-left,
  .nav-center,
  .nav-right {
    display: flex;
    align-items: center;
    gap: 1rem;

    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nav-center {
    flex: 1;
    justify-content: left;
  }

  .nav-right {
    flex: 1;
    justify-content: right;
  }

  .navbar a {
    display: inline-flex;
    align-items: center;
    justify-content: center;

    color: #FCF5E5;
    text-decoration: none;

    padding: 0.75rem 0.75rem;
    border-radius: 0.5rem;

    transition: transform 0.5s ease;
  }

  .navbar a:hover {
    text-shadow: 0 0 1rem rgba(0, 136, 255, 0.5);
    transform: translateY(-0.2rem);
    transition: transform 0.5s ease;
    outline: none; 
  }

  .navbar img {
    height: 2.5rem;
    width: auto;
    display: block;
  }

  .nav-left img {
    height: 3.5rem;
    padding-right: 1rem
  }

  #discord {
    /* make it white since i couldn't find a white svg (revert the color) */
    filter: invert(100%) sepia(100%) saturate(0%) hue-rotate(107deg) brightness(103%) contrast(100%);
  }
</style>
