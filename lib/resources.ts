export type ResourceSection = { heading: string; paragraphs: string[]; bullets?: string[] };

export type ResourceArticle = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  sections: ResourceSection[];
  references: { label: string; url: string }[];
};

export const resources: ResourceArticle[] = [
  {
    slug: "write-useful-social-media-captions",
    title: "How to Write Useful Social Media Captions",
    description: "A practical framework for writing clear, relevant captions that give audiences context and a useful next step.",
    published: "2026-12-16",
    updated: "2026-12-16",
    sections: [
      { heading: "Start with the purpose of the post", paragraphs: [
        "Before drafting a caption, decide what the post should help someone understand or do. A product update, a tutorial, a personal story and an event announcement need different information. Write down the one main point first. If the caption tries to communicate several unrelated messages, readers may struggle to identify what matters.",
        "Think about the audience's existing knowledge. A beginner may need a short explanation of a term that an experienced audience already understands. Use the language your intended readers use, but avoid unexplained jargon and exaggerated promises."
      ]},
      { heading: "Use a simple caption structure", paragraphs: [
        "A reliable starting structure is context, value and next step. The opening gives readers a reason to understand the post. The middle supplies the useful detail, example or instruction. The final line offers a relevant next step, such as trying a technique, reading a guide or asking a specific question.",
        "This is a flexible framework, not a formula that every post must follow. A short announcement may need only a clear fact and a date. A tutorial may need numbered steps. A personal update may work better as a concise story with a genuine lesson."
      ], bullets: [
        "Opening: identify the topic or problem without misleading clickbait.",
        "Useful detail: explain the key point in plain language.",
        "Next step: invite an action that fits the post and audience."
      ]},
      { heading: "Make the writing easy to scan", paragraphs: [
        "Put the most important information early. Break long captions into short paragraphs and use lists only when they make instructions easier to follow. Read the draft aloud: awkward phrases, repeated ideas and overly long sentences are easier to notice when spoken.",
        "Hashtags and emojis should support meaning rather than replace it. Choose tags that accurately describe the actual post. Do not add unrelated popular tags or imply that a hashtag guarantees reach. Platform features and display limits can change, so check the publishing interface before posting."
      ]},
      { heading: "Review accuracy, accessibility and links", paragraphs: [
        "Check names, dates, prices, product details and claims against the original source before publishing. If a post discusses a result, explain the conditions that produced it and avoid presenting one person's experience as a universal outcome. Disclose sponsorships or affiliate relationships clearly when applicable.",
        "Add meaningful alternative text to informative images when the platform provides that option. If the image contains essential information, include the key information in the caption too. Use descriptive link text and send readers to the specific page that supports the caption."
      ]},
      { heading: "A final editing checklist", paragraphs: [
        "A useful caption is not necessarily a long caption. It is one that gives the reader enough accurate context to understand the post. Remove filler, check spelling, confirm that the call to action is relevant and make sure the caption matches the media it accompanies. Review the final post on a mobile screen before publishing."
      ], bullets: [
        "Does the first sentence make the topic clear?",
        "Does every claim match the actual content?",
        "Can a reader understand the main point without guessing?",
        "Are hashtags, links and disclosures relevant?",
        "Have you checked the caption after adding the final media?"
      ]}
    ],
    references: [
      { label: "YouTube Help: Add tags to your videos", url: "https://support.google.com/youtube/answer/146402" },
      { label: "W3C: Images tutorial", url: "https://www.w3.org/WAI/tutorials/images/" }
    ]
  },
  {
    slug: "youtube-thumbnail-design-checklist",
    title: "YouTube Thumbnail Design: A Practical Checklist",
    description: "Learn how to plan readable, accurate thumbnails and check them at small sizes before publishing a video.",
    published: "2026-12-16",
    updated: "2026-12-16",
    sections: [
      { heading: "Make the subject immediately clear", paragraphs: [
        "A thumbnail is a small preview of a video, so its job is to communicate the subject quickly. Choose one central idea rather than trying to summarize every part of the video. A clear subject, a focused image and a short supporting phrase are usually easier to understand than a crowded layout.",
        "Start by writing the video's actual takeaway in one sentence. Then choose a visual that represents that takeaway. The thumbnail should create interest without promising a result, event or demonstration that the video does not contain."
      ]},
      { heading: "Build a simple visual hierarchy", paragraphs: [
        "Decide what viewers should notice first, second and third. The main subject should be visually distinct from the background. Supporting text should be short enough to read at a glance. Avoid placing important words near the edges where platform overlays or cropping may interfere.",
        "Contrast helps separate foreground elements, but contrast does not require using many colors. A restrained palette, consistent alignment and enough empty space can make a design easier to scan. Use a font that remains legible when the thumbnail is displayed at a small size."
      ], bullets: [
        "One primary subject or visual focal point.",
        "A short phrase only when it adds information not already obvious.",
        "Clear separation between text, subject and background.",
        "Consistent margins and alignment."
      ]},
      { heading: "Use images and text responsibly", paragraphs: [
        "Use photographs, illustrations and logos that you own or have permission to use. Do not use another creator's image, a trademark or a recognizable person's likeness in a misleading way. If the thumbnail includes a quote, statistic or product claim, verify it and make sure the video provides the promised context.",
        "Avoid excessive visual effects that make the image difficult to interpret. Small decorative elements often disappear on mobile screens. If you use an arrow, badge or highlight, it should point to something relevant rather than merely adding noise."
      ]},
      { heading: "Check the thumbnail at real viewing sizes", paragraphs: [
        "A design that looks polished on a large desktop canvas may become unreadable in a recommendations feed. Preview it at a small size and check whether the main subject and any text remain clear. Also inspect the image on a phone, where the available display area is limited.",
        "Export in the dimensions and file format currently recommended by the platform. YouTube's published guidance is the best source for current thumbnail specifications. Keep a high-quality original so you can revise the design without repeatedly degrading the image."
      ]},
      { heading: "Before you publish", paragraphs: [
        "Compare the thumbnail with the video's title and opening. They should work together: the title adds context, while the image provides a visual cue. Neither should misrepresent the content. After publishing, use your own channel analytics and controlled experiments where available; do not assume that one design rule guarantees clicks or views."
      ], bullets: [
        "The thumbnail accurately represents the video.",
        "The main idea is clear at a small size.",
        "Text is brief, readable and correctly spelled.",
        "Images and brand assets are authorized for use.",
        "The exported file follows current platform requirements."
      ]}
    ],
    references: [
      { label: "YouTube Help: Add video thumbnails", url: "https://support.google.com/youtube/answer/72431" },
      { label: "Creator Academy: Make your content stand out", url: "https://www.youtube.com/creators/" }
    ]
  },
  {
    slug: "prepare-video-clips-for-short-form",
    title: "How to Prepare Long Videos for Short-Form Clips",
    description: "A step-by-step editorial workflow for finding useful moments, checking context and preparing vertical clips from longer videos.",
    published: "2026-12-16",
    updated: "2026-12-16",
    sections: [
      { heading: "Choose a complete idea, not just a short moment", paragraphs: [
        "A strong short-form clip usually communicates one complete idea. Instead of selecting a random moment because it is energetic, look for a concise explanation, a useful demonstration, a clear answer or a story with a beginning and conclusion. A clip should make sense to someone who has not watched the full video.",
        "Review the original recording and note the sections that contain useful information. Keep enough lead-in for the viewer to understand the subject and enough ending for the point to feel complete. Removing too much context can change the meaning of what the speaker said."
      ]},
      { heading: "Plan the edit around the message", paragraphs: [
        "Write a short summary of the intended clip before editing. This helps you decide which sentences are essential and which pauses or repeated phrases can be removed. Preserve the speaker's meaning and do not rearrange statements in a way that changes their intent.",
        "If the clip contains instructions, retain any safety information, qualifications or important conditions. If it contains a claim about a product, service or result, check that the shortened version does not turn a qualified statement into an absolute promise."
      ]},
      { heading: "Reframe for a vertical screen", paragraphs: [
        "A vertical crop changes what the viewer can see. Keep the active speaker or main subject in frame, and check that important objects, captions and demonstrations are not cut off. For a conversation with multiple people, a single fixed crop may not work throughout the clip; review the full sequence before exporting.",
        "Leave enough space around captions and key visuals to avoid interface overlays. Use readable caption styling and check the timing against the spoken words. Captions should improve access and comprehension, not cover the main action."
      ]},
      { heading: "Check sound, captions and continuity", paragraphs: [
        "Listen to the complete edited clip with headphones or reliable speakers. Watch for sudden volume changes, clipped words, distracting background noise and abrupt edits. If music or sound effects are included, make sure you have the rights to use them on the destination platform.",
        "Review auto-generated captions carefully. Names, technical terms and numbers are often misrecognized. Correct punctuation and line breaks so the captions are easy to follow. If a clip depends on on-screen text, confirm that it remains visible long enough to read."
      ]},
      { heading: "Export and review before publishing", paragraphs: [
        "Choose an export resolution and format supported by the platform you intend to use. Avoid repeatedly exporting the same file through multiple apps because each re-encoding can reduce quality. Keep an unedited source and a final master so you can make future changes.",
        "Finally, watch the exported file from beginning to end on a phone. Confirm that the opening gives enough context, the message remains accurate, the crop is correct and the ending does not cut off a necessary point. A video-processing tool can speed up rough selection, but a human review is still needed before publication."
      ], bullets: [
        "The clip communicates one complete idea.",
        "The edit preserves the speaker's original meaning.",
        "The vertical crop keeps the important subject visible.",
        "Captions, audio and transitions have been reviewed.",
        "Music, footage and other assets are cleared for use."
      ]}
    ],
    references: [
      { label: "YouTube Help: Shorts upload tips", url: "https://support.google.com/youtube/answer/10059070" },
      { label: "YouTube Help Center", url: "https://support.google.com/youtube/" }
    ]
  },
  {
    slug: "image-compression-without-quality-surprises",
    title: "Image Compression: Reduce File Size Without Surprises",
    description: "Understand image formats, dimensions and quality settings so images load efficiently while remaining useful and clear.",
    published: "2026-12-16",
    updated: "2026-12-16",
    sections: [
      { heading: "Why image file size matters", paragraphs: [
        "Large image files take longer to transfer and can make pages feel slower, especially on mobile connections. Compression reduces the amount of data an image needs. The goal is not always to create the smallest possible file; it is to find a practical balance between file size, visual quality and the purpose of the image.",
        "Start by deciding where the image will be used. A small preview, a product image and a full-width photograph have different requirements. Uploading a very large image and displaying it at a tiny size often wastes bandwidth."
      ]},
      { heading: "Choose an appropriate format", paragraphs: [
        "JPEG is commonly used for photographs and can achieve small file sizes with lossy compression. PNG is useful when sharp edges, transparency or lossless storage are important, although photographic PNG files can be large. WebP and AVIF can offer efficient compression in supported environments, but check compatibility with the tools and platforms that will receive the file.",
        "No single format is best for every image. Compare the output in the actual context where it will appear. A logo with transparent areas has different needs from a detailed photograph."
      ]},
      { heading: "Resize before compressing", paragraphs: [
        "If an image is much larger than its display area, resize it to dimensions appropriate for that use. Keep the original file so you can produce another version later. Avoid enlarging a small source image unnecessarily because upscaling cannot restore detail that was never present.",
        "When preparing images for responsive pages, consider the largest expected display size and whether the site can serve different image sizes to different devices. Include width and height information in page markup so browsers can reserve space and reduce layout movement."
      ]},
      { heading: "Compare quality at normal viewing size", paragraphs: [
        "Compression artifacts may be hard to notice when an image is zoomed out or viewed at a thumbnail size. Compare the original and compressed versions at the size people will actually see. Pay particular attention to faces, text, gradients, fine lines and areas with subtle detail.",
        "If the image becomes visibly damaged, increase the quality setting or choose a different format. For images containing text or diagrams, prioritize legibility over a small reduction in file size."
      ]},
      { heading: "A safe image workflow", paragraphs: [
        "Keep an untouched original, create a resized working copy, then test one or more compression settings. Check the dimensions, file type and final size before uploading. Use descriptive filenames and meaningful alternative text when the image conveys information. Decorative images can use empty alternative text when appropriate.",
        "After publishing, check the page on both desktop and mobile. Efficient images are only one part of page performance: fonts, scripts, layout, hosting and caching also matter. Use a real performance test to identify the largest opportunities rather than assuming compression alone will solve every speed issue."
      ], bullets: [
        "Keep an original copy before editing.",
        "Resize to the actual display requirement.",
        "Choose a format that suits the image content.",
        "Compare visual quality at normal viewing size.",
        "Check the final file and page on mobile."
      ]}
    ],
    references: [
      { label: "web.dev: Optimize images", url: "https://web.dev/learn/performance/image-performance" },
      { label: "W3C: Images tutorial", url: "https://www.w3.org/WAI/tutorials/images/" }
    ]
  }
];
