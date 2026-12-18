/** Private client demo: indexing is OFF unless NEXT_PUBLIC_ALLOW_INDEXING=true (see README → Launch). */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
