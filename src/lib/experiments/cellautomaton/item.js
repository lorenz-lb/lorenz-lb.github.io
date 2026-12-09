import { resolve } from "$app/paths";
import thumb from './pix_cellular.png';
import Cellautomaton from "./cellautomaton.svelte";

let name = 'Cellular automaton'

export default {
    id: "CELLULARAUTOMATON",
    image: thumb,
    title: name,
    subtitle: "little cellular action!",
    tags: ["wasm", "Generative Art"].toSorted(),
    link: resolve(`experiments/cellautomaton`),
    component: Cellautomaton
};
