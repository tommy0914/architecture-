import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined;
const dataset = import.meta.env.VITE_SANITY_DATASET as string | undefined;

export const sanityConfigured = Boolean(projectId && dataset);

export const sanityClient = sanityConfigured
  ? createClient({
      projectId: projectId!,
      dataset: dataset!,
      apiVersion: "2026-03-26",
      useCdn: true,
    })
  : null;

const builder = sanityConfigured
  ? imageUrlBuilder({
      projectId: projectId!,
      dataset: dataset!,
    })
  : null;

export function urlFor(source: unknown) {
  if (!builder) return null;
  return builder.image(source);
}

