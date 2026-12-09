import { resolve } from "$app/paths";
import thumb from './pix_chexcel_2.png';
import Chexcel from "./chexcel.svelte";
import { type ItemData, FileType } from "#lib/types.ts";

export default {
    id: "CHEXCEL",
    image: thumb,
    title: "Chexcel.txt",
    subtitle: "The route to (almost) chess in Excel",
    tags: ["Excel"].toSorted(),
    link: resolve(`experiments/chexcel`),
    component: Chexcel,
    type: FileType.Document,
} as ItemData;
