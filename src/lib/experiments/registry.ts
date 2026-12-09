export const experiments = {
	dottify: () => import("#lib/experiments/dottify/dottify.svelte"),
	chexcel: () => import("#lib/experiments/chexcel/chexcel.svelte"),
	fontatlas: () => import("#lib/experiments/fontAtlas/fontAtlas.svelte"),
	mobility: () => import("#lib/experiments/mobility_models/mobility.svelte"),
	pond: () => import("#lib/experiments/thepond/thePond.svelte"),
}

export type ExperimentSlug = keyof typeof experiments;
