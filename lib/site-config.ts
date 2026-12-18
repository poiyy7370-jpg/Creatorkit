/**
 * Extra site settings used by the header, footer and homepage.
 *
 * SOCIAL LINKS: paste your full profile URLs below, for example
 * "https://www.instagram.com/yourname". Only links that are filled in
 * are shown in the footer. Leave a link empty ("") to hide it.
 */
export const social = {
  facebook: "https://www.facebook.com/share/1FTe5Mth72/",
  instagram: "https://www.instagram.com/creatorkit001?evlk=MXBzcXFpMzlqbTR1aQ==",
  whatsapp: "https://wa.me/923361485439",
  youtube: "https://youtube.com/@creatorkit001?si=duqxxKKp4_3r3-7Y",
  tiktok: "",
  x: "",
};

export const socialLabels: Record<keyof typeof social, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  youtube: "YouTube",
  tiktok: "TikTok",
  x: "X (Twitter)",
};

/** Tools highlighted on the homepage and in the footer, in this order. */
export const featuredSlugs = [
  "thumbnail-maker",
  "long-video-to-shorts",
  "hashtag-generator",
  "youtube-title-generator",
  "ai-photo-enhancer",
  "image-compressor",
  "word-counter",
];
