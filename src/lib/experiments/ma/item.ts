import { base } from "$app/paths";
import thumb from './thumb.png'
import MA from "./ma.svelte";
import { type ItemData, FileType } from "$lib/types";

export default {
    id: "MA",
    image: thumb,
    title: 'MA_final.txt',
    subtitle: "",
    tags: [].toSorted(),
    link: `${base}/experiments/ma`,
    component: MA,
    type: FileType.Document,
} as ItemData;
