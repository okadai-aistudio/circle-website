type StudioImage = { src: string; alt: string };

// Add the approved WebP in public/studio/ and its URL and alt text here.
export const studioImages: Partial<Record<"hero" | "web" | "robotics" | "games" | "making" | "learning", StudioImage>> = {};
