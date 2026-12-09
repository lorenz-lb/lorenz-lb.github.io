import { error } from '@sveltejs/kit';
import { experiments } from '#lib/experiments/registry.ts';
import type { PageLoad } from './$types';

export const prerender = true;

export function entries() {
  return Object.keys(experiments).map((experiment) => ({
    experiment
  }));
}

export const load: PageLoad = async ({ params }) => {
  const loader = experiments[params.experiment as keyof typeof experiments];

  if (!loader) {
    error(404, 'Experiment not found');
  }

  const module = await loader();

  return {
    Component: module.default,
    slug: params.experiment
  };
};
