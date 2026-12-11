/** Site-wide configuration. Personal details live in profile.ts and socials.ts. */
export const site = {
  /** Public address of the live site. NEXT_PUBLIC_SITE_URL overrides it (e.g. for a preview). */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://usansakhakarmi.com.np").replace(/\/$/, ""),
  locale: "en",
} as const;
