// QwickSite's official social profiles. The footer links them and the Organization schema lists them
// as `sameAs`, so search and AI engines can tie these accounts to the same entity as the website.
export const SOCIAL_PROFILES = [
  { name: "Facebook", href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_URL || "https://www.facebook.com/qwicksite" },
  { name: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL || "https://www.instagram.com/qwicksiteai" },
  { name: "TikTok", href: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK_URL || "https://www.tiktok.com/@qwicksite" },
  { name: "YouTube", href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL || "https://www.youtube.com/@qwicksite" },
  { name: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL || "https://www.linkedin.com/showcase/qwicksite-ai" },
] as const;

export type SocialProfileName = (typeof SOCIAL_PROFILES)[number]["name"];
