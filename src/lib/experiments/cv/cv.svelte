<script lang="ts">
  import { uiSettings } from "$lib/components/ui95/uiSettings.svelte";
  import cv_url from './CV.pdf?url'
  let currentWidth;
</script>


<main
  bind:offsetWidth={currentWidth}
  class="flex mx-[1px] items-center justify-center h-full"
>
  <iframe class="flex w-full h-full" src={cv_url}/>

</main>

<style>
  @import "$lib/components/ui95/assets/ui95.css";

  .cv {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 1rem;
  }

  hr {
    border: solid 2px #44546a;
  }

  h2 {
    font-size: x-large;
    color: #44546a;
  }

  .second-col {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    text-wrap-style: stable;
    align-content: flex-start;
  }

  .first-col {
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
    text-align: right;
    text-wrap-style: stable;
    text-wrap-mode: wrap;
    overflow-wrap: normal;

    font-size: large;
    gap: 3px;
    justify-content: end;
    padding-top: 3px;
  }

  .align-fix {
    transform: translateY(-0.15em);
  }

  .sub {
    font-size: medium;
  }

  .main {
    font-size: larger;
  }
</style>
