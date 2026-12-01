<script lang="ts">
  import type {
    Program,
    WindowData,
    WindowEvents,
    DataManipulator,
    WindowHints,
  } from "./ui95types";
  import Homebar from "./homebar.svelte";
  import Desktop from "./desktop.svelte";
  import Windowrenderer from "./windowrenderer.svelte";
  import { onMount } from "svelte";
  import { uiSettings } from "./uiSettings.svelte";

  let { toOpen }: { toOpen?: string[] } = $props();

  // ************ Short URL Mapping ************
  const urlMapping = new Map<string, string>([
    ["dot", "dottify"],
    ["mob", "mobilitymodels"],
    ["chx", "chexcel"],
    ["pond", "thepond"],
    ["ma", "ma"],
  ]);
  const itemdataToProgramID = new Map<string, number>();

  // ************ Programs & Files ************
  import type { ItemData } from "$lib/types";
  import dottify_item from "../../experiments/dottify/item";
  import mobility_item from "../../experiments/mobility_models/item";
  import cv_item from "../../experiments/cv/item";
  import scrum_item from "../../experiments/scrum/item";
  import chexcel_item from "../../experiments/chexcel/item";
  import thepond_item from "../../experiments/thepond/item";
  import fontAtlas_item from "../../experiments/fontAtlas/item";
  import ma from "../../experiments/ma/item";

  import error_item from "../ui95/errorMessage/item";
  let experiments: ItemData[] = [
    dottify_item,
    mobility_item,
    cv_item,
    scrum_item,
    chexcel_item,
    thepond_item,
    fontAtlas_item,
    ma,
  ];
  // add to url mapping
  experiments.forEach((x) => urlMapping.set(x.id.toLowerCase(), x.id));
  // ************ end Programs ************

  // svelte-ignore non_reactive_update
  let availableArea: HTMLDivElement;

  // svelte-ignore non_reactive_update
  let availablePrograms: Program[] = [];
  let openPrograms: Program[] = $state([]);

  let windowEvents: WindowEvents = {
    onClose: closeProgram,
    onMaximize: maximizeProgram,
    onMinimize: minimizeProgram,
    onChangeSize: changeSize,
    onChangePosition: changePosition,
  };

  let dataManipulator: DataManipulator = {
    setWindowData: setWindowData,
    setfocus: setfocus,
  };

  availablePrograms = experiments.map(
    (itemdata: ItemData, index: number): Program => {
      // do some sideeffect ...
      itemdataToProgramID.set(itemdata.id.toLowerCase(), index);

      return {
        id: index,
        image: itemdata.image,
        title: itemdata.title,
        component: itemdata.component,
        windowData: null,
        windowHints: null,
        type: itemdata.type,
      };
    },
  );

  // ************ Callbacks ************

  function openProgramByName(name: string) {
    console.log("try to open " + name);

    if (urlMapping.has(name)) {
      let itemID = urlMapping.get(name)?.toLowerCase();

      if (itemID && itemdataToProgramID.has(itemID)) {
        let programID = itemdataToProgramID.get(itemID);
        let program = availablePrograms.find((x) => x.id == programID);

        if (program) {
          let hints: WindowHints | null = null;

          program.windowHints = hints;
          openProgram(program);
        }
      }
    } else {
      console.log("could not find  " + name);

      let hints: WindowHints = { width: 400, height: 160 };
      hints.resizable = false;
      hints.disableWindowControl = true;

      if (uiSettings.isMobile) {
        hints.posX = availableArea.offsetWidth * 0.05;
        hints.posY = availableArea.offsetHeight * 0.3;
        hints.width = availableArea.offsetWidth * 0.9;
      }

      let errorProg: Program = {
        id: 1 + Math.max(...availablePrograms.map((x) => x.id)),
        image: error_item.image,
        title: `Could not find Program "${name}"`,
        windowData: null,
        component: error_item.component,
        windowHints: hints,
      };

      openProgram(errorProg);
    }
  }

  function openProgram(toOpen: Program): void {
    console.log("openProgram called (id: " + toOpen.id + ")");

    let program = openPrograms.find((p) => p.id === toOpen.id);

    if (program) {
      setfocus(toOpen.id);
    } else {
      openPrograms = [...openPrograms, toOpen];
    }
  }

  function closeProgram(id: number): void {
    openPrograms = openPrograms.filter((program: Program) => program.id != id);
  }

  function maximizeProgram(id: number): void {
    console.log("maximize called!");
    openPrograms = openPrograms.map((p) => {
      if (p.id == id) {
        return {
          ...p,
          windowData: {
            ...p.windowData!,
            maximized: !p.windowData!.maximized,
          },
        };
      }
      return p;
    });
  }

  function minimizeProgram(id: number): void {
    console.log("minimized called!");
    openPrograms = openPrograms.map((p) => {
      if (p.id == id) {
        return {
          ...p,
          windowData: {
            ...p.windowData!,
            minimized: true,
            hasfocus: false,
          },
        };
      }
      return p;
    });
  }

  function changeSize(id: number, newWidth: number, newHeight: number): void {
    // debut
    let tmp = openPrograms.find((pid) => pid.id == id);
    console.log("SizeChanged: " + tmp?.title);
    if (tmp) {
      console.log("\tfrom: ", tmp.windowData?.width);
      console.log("\tto  : ", newWidth);
    }
    // enddebug

    openPrograms = openPrograms.map((p) => {
      if (p.id == id) {
        return {
          ...p,
          windowData: { ...p.windowData!, width: newWidth, height: newHeight },
        };
      }
      return p;
    });
  }

  function changePosition(id: number, newPosX: number, newPosY: number): void {
    console.log("PositionChanged: " + id);
    openPrograms = openPrograms.map((p) => {
      if (p.id === id) {
        return {
          ...p,
          windowData: { ...p.windowData!, pos_x: newPosX, pos_y: newPosY },
        };
      } else {
        return {
          ...p,
        };
      }
    });
  }

  function setWindowData(id: number, windowData: WindowData): void {
    console.log("setWindowData called");

    openPrograms = openPrograms.map((program) => {
      if (program.id === id) {
        return { ...program, windowData: windowData };
      }
      return program;
    });
  }

  function setfocus(id: number): void {
    console.log("focused called, new focus: " + id);

    let max_z: number = Math.max(
      0,
      ...openPrograms
        .filter((p) => p.windowData?.zindex)
        .map((p) => p.windowData!.zindex),
    );

    openPrograms = openPrograms.map((p) => {
      if (p.id === id) {
        return {
          ...p,
          windowData: {
            ...p.windowData!,
            hasfocus: true,
            minimized: false,
            zindex: ++max_z,
          },
        };
      } else {
        return {
          ...p,
          windowData: { ...p.windowData!, hasfocus: false },
        };
      }
    });
  }

  onMount(() => {
    console.log("the component has mounted");

    setTimeout(() => {
      toOpen?.forEach((x) => {
        openProgramByName(x.toLowerCase());
      });
    }, 1);
  });
</script>

<div class="h-full w-full flex flex-col overflow-hidden absolute">
  <!-- Desktop  -->
  <div
    id="availableArea"
    class="relative flex overflow-hidden w-full flex-1"
    bind:this={availableArea}
  >
    <!-- icons and bg  -->
    <Desktop {availablePrograms} {openProgram}></Desktop>
    <!-- Windows -->
    <Windowrenderer
      {openPrograms}
      {windowEvents}
      {availableArea}
      {dataManipulator}
    ></Windowrenderer>
  </div>

  <!-- Homebar -->
  <div class="bg-red-500 z-[99999999]">
    <Homebar {openPrograms} {dataManipulator} {availablePrograms} {openProgram}
    ></Homebar>
  </div>
</div>
