<script lang="ts">
  import "../../../app.css";
  import { MediaQuery } from "svelte/reactivity";
  import { uiSettings } from "#lib/components/ui95/uiSettings.svelte.js";

  let { data } = $props();

  const large = new MediaQuery("min-width: 800px");

  $effect(() => {
    uiSettings.isMobile = !large.current;
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
  id="openWindow"
  class={`overflow-hidden absolute min-h-10 min-w-30 flex flex-col`}
  style=""
  role="region"
>
  <!-- headder -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div
    role="region"
    id="windowHead"
    class=" h-8 w-full flex flex-row justify-end items-center"
  >
    <p
      class="h-full w-full text-white flex justify-left items-center m-1 mx-2 overflow-hidden whitespace-nowrap break-keep font-bold"
    ></p>

    <div class="flex-1 flex w-full h-[70%] items-center px-1">
      <!-- minimize and maximize-->
      <div class="flex w-full h-full justify-end items-center mx-1">
        <button
          class="h-full aspect-square
              grid place-items-center
              text-black text-lg font-bold leading-0
              button3d
              headbutton"
        >
          <div
            class="w-[90%] h-[100%] flex items-end"
            style="border:solid transparent 3px;"
          >
            <hr class="w-[80%]" style="border: solid black 2px;" />
          </div>
        </button>

        <button
          class="h-full aspect-square
              grid place-items-center
              text-black text-lg font-bold
              button3d
              headbutton"
        >
          <div
            class="w-[70%] h-[70%]"
            style="border:solid black 2px;border-top-width: 4px;"
          ></div>
        </button>
      </div>
      <!-- close button-->
      <button class="headbutton"> X</button>
    </div>
  </div>
  <!-- contents-->
  <div class="flex-1 w-full flex flex-row overflow-hidden">
    <div
      class="flex-1 overflow-auto"
      style="font-family: {uiSettings.fontPixelated
        ? 'Windows95, sans-serif'
        : 'sans-serif'};
        {!uiSettings.isMobile ? 'font-size: 14pt;' : ''}
        "
    >
      <!-- svelte-ignore svelte_component_deprecated -->
      <svelte:component this={data.Component} />
    </div>
  </div>
</div>

<style>
  @import "../../../lib/components/ui95/assets/ui95.css";

  .headbutton {
    border-width: 2px;
    background-color: #c3c3c3;
    font-size: large;
    height: 100%;
    aspect-ratio: 1/1;
    font-weight: bold;
    text-align: center;
    display: flex;
    justify-content: center; /* Horizontale Zentrierung */
    align-items: center; /* Vertikale Zentrierung */
  }

  #windowHead {
    background-color: #000082;
    margin: 2px;
  }

  #openWindow {
    background-color: #c3c3c3;
    border: 2px solid;
    border-top-color: white;
    border-left-color: white;
    border-right-color: black;
    border-bottom-color: black;

    box-sizing: border-box;
  }

  .grayscale {
    filter: grayscale();
  }
</style>
