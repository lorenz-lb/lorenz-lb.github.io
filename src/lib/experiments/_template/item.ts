import { resolve } from "$app/paths";
import thumb from './thumb.png';
// import module
//import FontAtlas from './fontAtlas.svelte'
import { type ItemData, FileType } from "#lib/types.ts";

export default {
    id: "TEMPLATE",
    image: thumb,
    title: "TITLE",
    subtitle: "SUBTITLE",
    tags: ["TAG"].toSorted(),
    link: resolve(`experiments/PATH`),
    //component: FontAtlas,
    type: FileType.Executable,
} as ItemData;
