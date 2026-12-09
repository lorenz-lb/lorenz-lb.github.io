import { resolve } from "$app/paths";
import thumb from './thumb.png';
import Cv from "./cv.svelte";
import { type ItemData, FileType } from "#lib/types.ts";

export default {
    id: "CV",
    image: thumb,
    title: 'CV.txt',
    subtitle: "",
    tags: [].toSorted(),
    link: resolve(`experiments/cv`),
    component: Cv,
    type: FileType.Document,
} as ItemData;
