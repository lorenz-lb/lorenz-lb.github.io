import { resolve } from "$app/paths";
import thumb from './dottify.png';
import Dottify from "./dottify.svelte";
import { type ItemData, FileType } from "#lib/types.ts";

let name = 'dottify'

export default {
    id: "DOTTIFY",
    image: thumb,
    title: name,
    subtitle: "Transform an image into an dottified version with WASM",
    tags: ["rust", "wasm", "Generative Art"].toSorted(),
    link: resolve(`experiments/${name}`),
    component: Dottify,
    type: FileType.Executable,
} as ItemData;
