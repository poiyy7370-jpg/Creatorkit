export type Tool = {
  slug: string;
  name: string;
  category: "YouTube" | "Instagram" | "Image" | "Text" | "Video";
  description: string;
  seoTitle: string;
  metaDescription: string;
  content?: string;
  howToUse?: string[];
  faqs?: {
    question: string;
    answer: string;
  }[];
  popular?: boolean;
  added: string;
};

export const tools: Tool[] = [
  {
    slug: "word-counter",
    name: "Word Counter",
    category: "Text",
    description: "Count words, sentences, paragraphs and reading time.",
    seoTitle: "Free Word Counter – Count Words & Sentences | CreatorKit",
    metaDescription: "Count words, characters, sentences and paragraphs instantly with CreatorKit's free online word counter.",
    popular: true,
    content: "CreatorKit Word Counter is a free online tool that helps you count words, characters, sentences and paragraphs in your text. It also estimates reading time. It is useful for students, writers, bloggers and content creators. Simply type or paste your text to see instant results. Your text is processed directly in your browser.",
    howToUse: [
      "Open the Word Counter tool.",
      "Type or paste your text into the text area.",
      "View the total words, characters, sentences and paragraphs.",
      "Check the estimated reading time.",
      "Click Clear to start again."
    ],
    faqs: [
      {
        question: "Is CreatorKit Word Counter free?",
        answer: "Yes, you can use this tool for free without creating an account."
      },
      {
        question: "Does it count characters?",
        answer: "Yes, it counts characters along with words, sentences and paragraphs."
      },
      {
        question: "Can I use it for essays and articles?",
        answer: "Yes, it is useful for checking essays, articles and blog posts."
      },
      {
        question: "Is my text uploaded to a server?",
        answer: "The tool processes your text directly in your browser."
      }
    ],
    added: "2026-11-12",
  },
  {
    slug: "character-counter",
    name: "Character Counter",
    category: "Text",
    description: "Check characters against limits for YouTube, Instagram, and more.",
    seoTitle: "Free Character Counter Online | CreatorKit",
    metaDescription: "Count characters, words and spaces instantly. Check text length for Instagram, YouTube and other platforms.",
    content: "CreatorKit Character Counter is a free online tool for checking the length of your text. It helps you count characters, including spaces, and words so you can prepare text for social media profiles, captions, titles, descriptions and other content with character limits. Enter or paste your text and check its length instantly.",
    howToUse: [
      "Open the Character Counter tool.",
      "Type or paste your text into the text area.",
      "Check the total character count.",
      "Review the word count and other displayed statistics.",
      "Edit your text until it meets your required limit."
    ],
    faqs: [
      {
        question: "Is the Character Counter free?",
        answer: "Yes, CreatorKit provides this character counting tool for free."
      },
      {
        question: "Does it count spaces?",
        answer: "Yes, spaces are included in the character count."
      },
      {
        question: "Can I use it for social media captions?",
        answer: "Yes, you can check text length for captions, bios, titles and descriptions."
      },
      {
        question: "Do I need to install an app?",
        answer: "No, you can use the tool directly in your web browser."
      }
    ],
    popular: true,
    added: "2026-11-12",
  },
  {
    slug: "hashtag-generator",
    name: "Hashtag Generator",
    category: "Instagram",
    description: "Generate topic-based hashtag ideas for Instagram, TikTok and YouTube.",
    seoTitle: "Free Hashtag Generator for Instagram | CreatorKit",
    metaDescription: "Generate hashtag ideas for Instagram, TikTok and YouTube from a topic or niche. Review relevant suggestions and copy your selected tags for free.",
    content: "CreatorKit's free hashtag generator turns a topic or niche into keyword-based hashtag ideas for Instagram, TikTok and YouTube. Enter a clear subject such as home gardening, choose a platform, and select how many suggestions to generate. The tool builds suggestions from the words in your topic and a small set of platform-related tags, then lets you copy them. It does not connect to live trend feeds or report hashtag popularity, search volume or engagement. Use it to brainstorm a starting list, then keep only tags that accurately describe your specific post and audience.",
    howToUse: [
      "Open the Hashtag Generator.",
      "Enter your topic, niche or keyword.",
      "Generate hashtag suggestions.",
      "Review the suggested hashtags and choose relevant ones.",
      "Copy the hashtags and add them to your social media post."
    ],
    faqs: [
      {
        question: "Is CreatorKit Hashtag Generator free?",
        answer: "Yes. You can generate and copy hashtag ideas without creating an account."
      },
      {
        question: "Can I use the generator for Instagram, TikTok and YouTube?",
        answer: "Yes. Choose Instagram, TikTok or YouTube in the platform selector before generating suggestions."
      },
      {
        question: "Does this tool show live trending hashtags?",
        answer: "No. It creates keyword-based suggestions from your topic and platform selection. It does not fetch live trend rankings, popularity, search volume or engagement data."
      },
      {
        question: "How can I get more relevant hashtag ideas?",
        answer: "Enter a specific topic or niche, choose the platform where you will publish, and review each suggestion. Remove tags that do not describe the actual post."
      },
      {
        question: "Can hashtags guarantee more views or followers?",
        answer: "No. Relevant hashtags can help describe and categorize a post, but they cannot guarantee reach, views or followers."
      },
      {
        question: "Should I use every generated hashtag?",
        answer: "No. Select only the suggestions that accurately match your content and audience."
      }
    ],
    popular: true,
    added: "2026-11-12",
  },
  {
    slug: "youtube-title-generator",
    name: "YouTube Title Generator",
    category: "YouTube",
    description: "Brainstorm YouTube video titles from your topic and main takeaway. Explore alternative angles and choose wording that accurately describes your video.",
    seoTitle: "Free YouTube Title Generator | CreatorKit",
    metaDescription: "Generate YouTube title ideas from your video topic. Compare clear, relevant title options and customize the best fit for free.",
    content: "CreatorKit YouTube Title Generator helps video creators brainstorm title ideas for their YouTube content. A clear and interesting title helps viewers understand what a video is about. Enter your video topic and explore different title suggestions. You can adapt the ideas to match your content, audience and channel style.",
    howToUse: [
      "Open the YouTube Title Generator.",
      "Enter your video topic or main keyword.",
      "Generate title ideas.",
      "Review the suggested titles and select a suitable option.",
      "Edit the title to accurately represent your video."
    ],
    faqs: [
      {
        question: "Is the YouTube Title Generator free?",
        answer: "Yes, CreatorKit lets you generate YouTube title ideas for free."
      },
      {
        question: "Can I use the generated titles on YouTube?",
        answer: "Yes, you can customize and use suitable title ideas for your videos."
      },
      {
        question: "Will these titles guarantee more views?",
        answer: "No title can guarantee views. Video quality, audience interest and relevance also matter."
      },
      {
        question: "Should I include keywords in my title?",
        answer: "Using relevant keywords naturally can help viewers understand your video's topic."
      },
      {
        question: "How do I create a clear YouTube title?",
        answer: "Describe the video's real subject and main benefit in concise language. Avoid promises or claims that the video does not support."
      },
      {
        question: "Can I generate multiple title styles?",
        answer: "Use the suggestions to compare different angles, then edit the wording to match your audience and the actual video."
      },
      {
        question: "Should I put keywords in my YouTube title?",
        answer: "Include the main topic naturally when it helps viewers understand the video. Avoid repeating keywords unnaturally."
      },
      {
        question: "Can a title generator guarantee more views?",
        answer: "No. Generated titles are brainstorming suggestions, not performance predictions. Audience interest and the video itself also matter."
      },
    ],
    popular: true,
    added: "2026-11-12",
  },
  {
    slug: "youtube-description-generator",
    name: "YouTube Description Generator",
    category: "YouTube",
    description: "Create a structured YouTube description draft with a clear summary, useful links, chapters and a call to action. Review every detail before publishing.",
    seoTitle: "Free YouTube Description Generator | CreatorKit",
    metaDescription: "Create clear YouTube video descriptions with summaries, chapters, links and calls to action. Draft and edit for free.",
    content: "CreatorKit YouTube Description Generator helps creators prepare organized descriptions for their videos. A useful description can explain the video topic, provide relevant information and guide viewers toward links or other content. Generate a starting draft using your topic and customize it with accurate details before publishing.",
    howToUse: [
      "Open the YouTube Description Generator.",
      "Enter your video topic and relevant details.",
      "Generate a description draft.",
      "Review the suggested keywords, hashtags and call to action.",
      "Customize and copy the description into your YouTube video."
    ],
    faqs: [
      {
        question: "Is this YouTube Description Generator free?",
        answer: "Yes, you can use CreatorKit to generate description drafts for free."
      },
      {
        question: "Can I add keywords to my description?",
        answer: "Yes, include relevant keywords naturally when preparing your video description."
      },
      {
        question: "Can I add links to my YouTube description?",
        answer: "Yes, you can add your website, social media and other relevant links when editing the final description."
      },
      {
        question: "Should I review generated descriptions?",
        answer: "Yes, always check the generated text and update it with accurate information about your video."
      },
      {
        question: "What should a YouTube video description include?",
        answer: "Start with an accurate summary, then add useful links, chapters or timestamps, credits and a relevant next step when they apply."
      },
      {
        question: "Can this generator create video chapters?",
        answer: "It can help draft description text, but you must add and verify timestamps yourself against the finished video."
      },
      {
        question: "Does a generated description improve rankings automatically?",
        answer: "No. A draft cannot guarantee rankings or views. Keep it accurate, useful and relevant to the actual video."
      },
      {
        question: "Can I paste generated text directly into YouTube?",
        answer: "Review and edit it first. Check links, names, claims, timestamps and any details that the tool cannot independently verify."
      },
    ],
    added: "2026-11-13",
  },
  {
    slug: "instagram-bio-generator",
    name: "Instagram Bio Generator",
    category: "Instagram",
    description: "Generate Instagram bio ideas for personal profiles, creators and businesses. Choose a style, personalize the wording and check the character count.",
    seoTitle: "Free Instagram Bio Generator | CreatorKit",
    metaDescription: "Create Instagram bio ideas for creators, personal profiles and businesses. Explore styles, check the character count and customize your bio for free.",
    content: "CreatorKit Instagram Bio Generator helps users create profile bio ideas for personal accounts, creators, influencers and businesses. A good bio introduces who you are and what your profile offers. Explore different writing styles and customize the result to reflect your personality, brand or interests.",
    howToUse: [
      "Open the Instagram Bio Generator.",
      "Enter your interests, profession or profile topic.",
      "Choose your preferred bio style.",
      "Generate bio suggestions.",
      "Review and copy a suitable bio to your Instagram profile."
    ],
    faqs: [
      {
        question: "Is the Instagram Bio Generator free?",
        answer: "Yes, CreatorKit offers free Instagram bio ideas."
      },
      {
        question: "Can I generate bios for business accounts?",
        answer: "Yes, you can create bio ideas for personal profiles, creators and businesses."
      },
      {
        question: "Can I customize the generated bio?",
        answer: "Yes, you can edit the suggestions to match your personality or brand."
      },
      {
        question: "What is Instagram's bio character limit?",
        answer: "Instagram bios have a 150-character limit. Check your final text before saving it to your profile."
      },
      {
        question: "How do I write a useful Instagram bio?",
        answer: "Explain what the account is about, who it helps or what it shares, and include a clear next step only when useful."
      },
      {
        question: "Can I make a bio for a business or creator account?",
        answer: "Yes. Enter the real subject, service or creator focus and customize the suggestions so they accurately represent the profile."
      },
      {
        question: "Will the generated bio fit Instagram's limit?",
        answer: "Check the character count shown by the tool and confirm the final text in Instagram before saving, because platform rules can change."
      },
      {
        question: "Should I add emojis and hashtags to my bio?",
        answer: "Use them only when they improve clarity. A short, readable description is more useful than filling the bio with unrelated symbols or tags."
      },
    ],
    popular: true,
    added: "2026-11-13",
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    category: "Image",
    description: "Shrink JPG, PNG and WebP files in your browser. Nothing is uploaded.",
    seoTitle: "Free Online Image Compressor – JPG, PNG, WebP | CreatorKit",
    metaDescription: "Compress JPG, PNG and WebP images online for free. Reduce image file size directly in your browser.",
    content: "CreatorKit Image Compressor helps reduce the file size of images for websites, social media, email and everyday sharing. Smaller image files can make uploads easier and help reduce storage usage. Choose an image and adjust the available compression settings. Image processing takes place directly in your browser.",
    howToUse: [
      "Open the Image Compressor tool.",
      "Select or upload a JPG, PNG or WebP image.",
      "Choose the available compression settings.",
      "Process the image and review the result.",
      "Download the compressed image to your device."
    ],
    faqs: [
      {
        question: "Is the Image Compressor free?",
        answer: "Yes, you can compress supported images using CreatorKit for free."
      },
      {
        question: "Which image formats are supported?",
        answer: "The tool supports JPG, PNG and WebP images."
      },
      {
        question: "Will compression reduce image quality?",
        answer: "Depending on the compression settings, some image quality may change. Review the result before downloading."
      },
      {
        question: "Are my images uploaded to a server?",
        answer: "Image processing takes place directly in your browser, according to the tool's current functionality."
      }
    ],
    popular: true,
    added: "2026-11-13",
  },
  {
    slug: "image-resizer",
    name: "Image Resizer",
    category: "Image",
    description: "Resize to exact dimensions with optional aspect-ratio lock.",
    seoTitle: "Free Online Image Resizer – Resize Images | CreatorKit",
    metaDescription: "Resize images to custom width and height online. Keep the aspect ratio with CreatorKit's free image resizer.",
    content: "CreatorKit Image Resizer is a free online tool for changing image dimensions. You can prepare images for websites, social media, presentations and other projects by choosing a custom width and height. The optional aspect-ratio lock helps maintain the original image proportions while resizing.",
    howToUse: [
      "Open the Image Resizer tool.",
      "Select an image from your device.",
      "Enter the desired width and height.",
      "Enable the aspect-ratio lock if you want to preserve image proportions.",
      "Apply the resize and download the result."
    ],
    faqs: [
      {
        question: "Is the Image Resizer free?",
        answer: "Yes, CreatorKit provides this image resizing tool for free."
      },
      {
        question: "Can I set custom image dimensions?",
        answer: "Yes, you can enter your preferred width and height."
      },
      {
        question: "What does aspect-ratio lock do?",
        answer: "It helps maintain the original proportions when you change image dimensions."
      },
      {
        question: "Can I resize images for social media?",
        answer: "Yes, you can enter dimensions suitable for your intended social media platform."
      }
    ],
    added: "2026-11-13",
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    category: "Image",
    description: "Create a customizable QR code from text or a website URL and download it as a PNG.",
    seoTitle: "Free QR Code Generator Online – Custom PNG | CreatorKit",
    metaDescription: "Create a free QR code from any text or URL. Customize its size, colors and error correction, then download a PNG ready to test and share.",
    content: "Use CreatorKit's free QR code generator to turn a website address or plain text into a scannable QR code image. Enter the exact content, choose an output size, set the code and background colors, and select an error-correction level before generating the PNG. This is a static QR code: the destination or encoded text is fixed when you create it, so changing a web page later will not change the code. You can use a QR image on a flyer, event poster, menu, presentation, product insert or digital screen. Before printing or sharing it, scan the downloaded image with a phone camera and confirm that it opens the right destination.",
    howToUse: [
      "Open the QR Code Generator.",
      "Enter a website URL or text.",
      "Generate your QR code.",
      "Review the generated code.",
      "Download the QR code as a PNG image."
    ],
    faqs: [
      {
        question: "Is CreatorKit QR Code Generator free?",
        answer: "Yes. You can create a QR code from text or a URL and download the PNG without creating an account."
      },
      {
        question: "Can I make a QR code for a website link?",
        answer: "Yes. Paste the full website URL into the text field, generate the code, then scan it to confirm that it opens the intended page."
      },
      {
        question: "Can I customize the QR code?",
        answer: "Yes. You can change the output size, code color, background color and error-correction level before generating it."
      },
      {
        question: "Does this generator create static or dynamic QR codes?",
        answer: "It creates static QR codes. The encoded text or URL is fixed in the downloaded image and cannot be edited afterward."
      },
      {
        question: "Will my QR code expire?",
        answer: "A static QR code image does not have an automatic expiry date. However, a website link can stop working if its destination is moved, deleted or taken offline."
      },
      {
        question: "How do I check whether a QR code works?",
        answer: "Scan the downloaded PNG with a phone camera or QR scanner. Check the decoded text or destination before printing or publishing the image."
      },
      {
        question: "What is QR code error correction?",
        answer: "Error correction adds redundancy that can help a QR code remain readable if part of it is damaged. Higher levels can make the pattern denser, so test the final image at its intended size."
      },
      {
        question: "Can I change the destination after downloading the QR code?",
        answer: "No. This tool creates a static code. To change the destination, generate and download a new QR code with the updated URL."
      }
    ],
    added: "2026-11-13",
  },
  {
    slug: "youtube-thumbnail-resizer",
    name: "YouTube Thumbnail Resizer",
    category: "YouTube",
    description: "Prepare an image for a YouTube thumbnail using a 1280 × 720 canvas. Resize, review the crop and check the final file before upload.",
    seoTitle: "YouTube Thumbnail Resizer – 1280x720 | CreatorKit",
    metaDescription: "Resize images for YouTube thumbnails with a 1280 × 720 canvas. Prepare a clear thumbnail image online with CreatorKit.",
    content: "CreatorKit YouTube Thumbnail Resizer helps creators prepare images for YouTube video thumbnails. The tool is designed to resize images to the commonly recommended 1280 x 720 pixel dimensions. A properly sized thumbnail can help present your video clearly across devices. Review the final image and file size before uploading it to YouTube.",
    howToUse: [
      "Open the YouTube Thumbnail Resizer.",
      "Select an image from your device.",
      "Use the available resizing option to prepare a 1280 x 720 thumbnail.",
      "Review the resized image and its file size.",
      "Download the image and upload it to your YouTube video."
    ],
    faqs: [
      {
        question: "What is the recommended YouTube thumbnail size?",
        answer: "YouTube commonly recommends a thumbnail resolution of 1280 x 720 pixels."
      },
      {
        question: "Is this thumbnail resizer free?",
        answer: "Yes, you can resize thumbnails with CreatorKit for free."
      },
      {
        question: "Can I use my own photo?",
        answer: "Yes, you can select an image from your device and resize it."
      },
      {
        question: "Should my thumbnail file be under 2 MB?",
        answer: "YouTube's thumbnail upload requirements include a maximum file size of 2 MB for many supported image formats. Check YouTube's current requirements before uploading."
      },
      {
        question: "What size is commonly used for a YouTube thumbnail?",
        answer: "A 16:9 image at 1280 × 720 pixels is commonly recommended. Check YouTube's current upload requirements before publishing."
      },
      {
        question: "Does resizing design my thumbnail?",
        answer: "No. This tool changes image dimensions; it does not automatically create a complete thumbnail design or guarantee more clicks."
      },
      {
        question: "Will enlarging a small image make it sharper?",
        answer: "Not necessarily. Enlarging a low-resolution source can make it look soft because resizing cannot restore missing detail."
      },
      {
        question: "What should I check before uploading?",
        answer: "Review the crop, text readability, image clarity, format and file size, then confirm the current requirements in YouTube."
      },
    ],
    added: "2026-11-13",
  },
  {
    slug: "thumbnail-maker",
    name: "All-in-One Thumbnail Maker",
    category: "Image",
    description: "Create custom thumbnails for YouTube, Facebook, Instagram and TikTok with photos, text and colors.",
    seoTitle: "Free YouTube & Social Media Thumbnail Maker | CreatorKit",
    metaDescription: "Create custom thumbnails for YouTube, Facebook, Instagram and TikTok with photos, text and colors.",
    content: "CreatorKit All-in-One Thumbnail Maker helps content creators design custom thumbnails for video and social media content. You can combine photos, text and colors to create a visual design that matches your content. Use it to prepare thumbnail ideas for YouTube, Facebook, Instagram and TikTok, then review the final design before downloading.",
    howToUse: [
      "Open the Thumbnail Maker.",
      "Choose or upload a photo for your design.",
      "Add your preferred text and colors.",
      "Adjust the design to match your content and platform.",
      "Review and download your finished thumbnail."
    ],
    faqs: [
      {
        question: "Is the Thumbnail Maker free?",
        answer: "Yes, CreatorKit provides a free online thumbnail creation tool."
      },
      {
        question: "Can I create YouTube thumbnails?",
        answer: "Yes, you can create custom thumbnail designs for YouTube videos."
      },
      {
        question: "Can I add my own photos and text?",
        answer: "Yes, the tool supports adding photos and text to your thumbnail design."
      },
      {
        question: "Can I use thumbnails on other social media platforms?",
        answer: "Yes, you can create designs intended for Facebook, Instagram, TikTok and other content platforms."
      }
    ],
    added: "2026-11-13",
  },
  {
    slug: "long-video-to-shorts",
    name: "Long Video to Shorts Converter",
    category: "Video",
    description: "Create a short clip from a longer video using the available duration and framing controls. Preview the result before downloading and sharing.",
    seoTitle: "Long Video to Shorts Converter Online | CreatorKit",
    metaDescription: "Turn a longer video into a focused short clip. Choose a useful moment, preview the framing and prepare a vertical video for sharing.",
    content: "CreatorKit Long Video to Shorts Converter helps creators prepare shorter vertical video clips from longer videos. Short-form videos are commonly used on YouTube Shorts and other vertical video platforms. Select a source video, choose the available clip duration and process the video in your browser. Review the output before publishing it.",
    howToUse: [
      "Open the Long Video to Shorts Converter.",
      "Select a supported video file from your device.",
      "Choose your preferred clip duration: 15, 30 or 60 seconds.",
      "Select the video processing option and start conversion.",
      "Wait for the video processing to complete.",
      "Preview your converted vertical video clip.",
      "Download the finished video to your device."
    ],
    faqs: [
      {
        question: "Is the Video to Shorts Converter free?",
        answer: "Yes, CreatorKit offers this browser-based video conversion tool for free."
      },
      {
        question: "Can I create 15, 30 and 60-second clips?",
        answer: "The tool provides available duration options including 15, 30 and 60 seconds."
      },
      {
        question: "Does the tool process videos in the browser?",
        answer: "Yes, video processing is performed in your browser using FFmpeg WebAssembly."
      },
      {
        question: "Can I use the converted clips on YouTube Shorts?",
        answer: "You can prepare vertical clips for YouTube Shorts, but make sure your final video meets YouTube's current format and duration requirements."
      },
      {
        question: "Can I convert any long video into a short?",
        answer: "Use a video format supported by the browser tool. Large files may take longer and use more device memory."
      },
      {
        question: "How do I choose a good short clip?",
        answer: "Select one focused moment with enough context to make sense on its own, and avoid cutting off the key explanation."
      },
      {
        question: "Does the tool automatically publish to YouTube Shorts?",
        answer: "No. It prepares a video file for download; review it and upload it to your chosen platform yourself."
      },
      {
        question: "Why should I preview the exported clip?",
        answer: "Check the full clip for framing, sound, timing and context before sharing it."
      },
    ],
    added: "2026-11-13",
  },
  {
    slug: "ai-photo-enhancer",
    name: "Photo Enhancer",
    category: "Image",
    description: "Adjust brightness, contrast, saturation, warmth and crop settings in your browser.",
    seoTitle: "Free Online Photo Enhancer and Image Editor | CreatorKit",
    metaDescription: "Edit photos in your browser with brightness, contrast, saturation, warmth, rotation and crop controls. No upload required.",
    content: "CreatorKit Photo Enhancer is a browser-based image editor with practical adjustment controls. It lets you change brightness, contrast, saturation and warmth, rotate an image, choose common crop ratios and download the edited result. Its automatic enhancement applies image adjustments; it is not a generative AI editor or a dedicated AI resolution upscaler. Images are processed locally in your browser.",
    howToUse: [
      "Open the Photo Enhancer tool.",
      "Select a photo from your device.",
      "Use Auto Enhance or adjust brightness, contrast, saturation and warmth. Rotate or crop the image if needed.",
      "Preview the edited image and make further changes if needed.",
      "Download your enhanced photo."
    ],
    faqs: [
      {
        question: "Is CreatorKit Photo Enhancer free?",
        answer: "Yes, you can use the available photo enhancement features for free."
      },
      {
        question: "Which editing controls are available?",
        answer: "You can adjust brightness, contrast, saturation and warmth, rotate the image, choose a crop ratio, and use Auto Enhance for suggested adjustments."
      },
      {
        question: "Can I use the tool for social media photos?",
        answer: "Yes, you can edit photos for social media posts and other creative projects."
      },
      {
        question: "Does this tool use generative AI or upscale image resolution?",
        answer: "No. The current tool applies browser-based image adjustments and does not provide generative AI editing or dedicated AI resolution upscaling."
      }
    ],
    added: "2026-11-13",
  },

  {
    slug: "image-pdf-to-text",
    name: "Image & PDF to Text Converter",
    category: "Text",
    description: "Extract editable text from images and PDF documents with browser-based OCR.",
    seoTitle: "Image & PDF to Text Converter – Free Online OCR | CreatorKit",
    metaDescription: "Extract text from JPG, PNG and PDF files with free browser-based OCR. Supports English, Urdu and Arabic.",
    popular: true,
    content: "CreatorKit Image and PDF to Text Converter uses optical character recognition (OCR) to turn scanned images and PDF pages into editable text. Choose English, Urdu, Arabic or a combined English and Urdu recognition option, review the extracted text, make corrections, and copy or download it as a text file. Processing takes place in your browser.",
    howToUse: ["Choose an image or PDF file from your device.", "Select the language that best matches the document.", "Start text extraction and wait for the OCR process to finish.", "Review and correct the extracted text in the editor.", "Copy the text or download it as a TXT file."],
    faqs: [
      { question: "Which file types can I use?", answer: "You can select common image formats such as JPG, PNG, WebP and BMP, or a PDF document." },
      { question: "Which languages are supported?", answer: "The tool offers English, Urdu, Arabic and English plus Urdu recognition. Recognition quality depends on scan clarity and language layout." },
      { question: "Can it extract text from scanned PDFs?", answer: "Yes. PDF pages are rendered in your browser and processed with OCR. It is intended for scanned pages and image-based documents." },
      { question: "Will the extracted text be perfect?", answer: "OCR can make mistakes with handwriting, blur, unusual fonts, tables and low-quality scans. Always proofread important text." },
      { question: "Are my files uploaded?", answer: "File recognition runs in your browser. The OCR engine and language data are downloaded from a public CDN when first needed." }
    ],
    added: "2026-12-14",
  },
  {
    slug: "image-pdf-converter",
    name: "Image to PDF & PDF to Image Converter",
    category: "Image",
    description: "Combine images into a PDF or export PDF pages as high-resolution PNG and JPG files.",
    seoTitle: "Image to PDF & PDF to Image Converter Online | CreatorKit",
    metaDescription: "Convert multiple images into one PDF or export PDF pages as high-resolution PNG and JPG images for free.",
    popular: true,
    content: "CreatorKit Image to PDF and PDF to Image Converter provides two browser-based workflows. Combine multiple images into a single PDF with page sizes based on each image, or render PDF pages as PNG or JPG files. Choose output quality and page resolution, preview converted pages, and download your files without uploading source documents to a conversion server.",
    howToUse: ["To create a PDF, select one or more images from your device.", "Choose the image quality and select Convert images to PDF.", "To export PDF pages, select a PDF document in the second section.", "Choose the output resolution and PNG or JPG format.", "Start conversion and download each page image."],
    faqs: [
      { question: "Can I combine multiple images into one PDF?", answer: "Yes. Select multiple images and the tool combines them into one PDF, with one image per page." },
      { question: "Can I convert PDF pages into images?", answer: "Yes. Each PDF page can be exported as a separate PNG or JPG image." },
      { question: "Can I choose image resolution?", answer: "Yes. PDF pages can be rendered at standard, high, very high or maximum resolution. Higher settings create larger files and use more memory." },
      { question: "Are my files uploaded?", answer: "Conversion takes place locally in your browser. The PDF processing libraries are loaded from a public CDN when needed." },
      { question: "Does the tool support large documents?", answer: "It supports multi-page PDFs, but very large documents or maximum-resolution exports may use substantial device memory. Convert large files in smaller batches if needed." }
    ],
    added: "2026-12-14",
  },

  {
    "slug": "social-media-post-maker",
    "name": "Social Media Post Maker",
    "category": "Instagram",
    "description": "Design square social media posts with custom text, colors and an optional photo.",
    "seoTitle": "Free Social Media Post Maker Online | CreatorKit",
    "metaDescription": "Design square social media posts with custom text, colors and an optional photo. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Social Media Post Maker is a free online tool designed to help creators complete a focused content workflow. Create a social post layout, preview it and download a PNG. Designs are created locally in your browser. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Enter a headline and supporting text, choose a background and optional photo, then export your post as PNG."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "background-remover",
    "name": "Background Remover",
    "category": "Image",
    "description": "Remove a plain, solid-color image background with an adjustable color tolerance.",
    "seoTitle": "Free Background Remover Online | CreatorKit",
    "metaDescription": "Remove a plain, solid-color image background with an adjustable color tolerance. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Background Remover is a free online tool designed to help creators complete a focused content workflow. Select an image, sample its background color and adjust tolerance to make similar pixels transparent. Complex backgrounds and hair edges may need a dedicated AI segmentation service. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Upload a photo, sample the background color or choose white, adjust tolerance, preview transparency and download a PNG."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "photo-collage-maker",
    "name": "Photo Collage Maker",
    "category": "Image",
    "description": "Arrange multiple photos into a simple grid collage and download the result.",
    "seoTitle": "Free Photo Collage Maker Online | CreatorKit",
    "metaDescription": "Arrange multiple photos into a simple grid collage and download the result. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Photo Collage Maker is a free online tool designed to help creators complete a focused content workflow. Combine several images into a clean grid collage. Choose a layout, spacing and background color, then export a single image. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Select at least two photos, choose the grid columns and spacing, preview the collage and download it."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "carousel-maker",
    "name": "Carousel Maker",
    "category": "Instagram",
    "description": "Prepare a sequence of square carousel slides from your photos and captions.",
    "seoTitle": "Free Carousel Maker Online | CreatorKit",
    "metaDescription": "Prepare a sequence of square carousel slides from your photos and captions. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Carousel Maker is a free online tool designed to help creators complete a focused content workflow. Create a consistent set of square social carousel slides. Add a title and caption for each image, then download the slides individually in order. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Upload up to ten photos, add optional slide text, review the sequence and download each slide."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "watermark-maker",
    "name": "Watermark Maker",
    "category": "Image",
    "description": "Add a text watermark to an image with adjustable size, position and opacity.",
    "seoTitle": "Free Watermark Maker Online | CreatorKit",
    "metaDescription": "Add a text watermark to an image with adjustable size, position and opacity. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Watermark Maker is a free online tool designed to help creators complete a focused content workflow. Place a text watermark over an image to label ownership or add a brand name. Review placement and contrast before exporting. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Upload an image, enter watermark text, adjust size and opacity, choose a position and download the result."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "online-video-editor",
    "name": "Online Video Editor",
    "category": "Video",
    "description": "Trim a video clip in your browser and export the selected section as MP4.",
    "seoTitle": "Free Online Video Editor Online | CreatorKit",
    "metaDescription": "Trim a video clip in your browser and export the selected section as MP4. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Online Video Editor is a free online tool designed to help creators complete a focused content workflow. Use browser-based FFmpeg processing to trim the beginning and end of a video. This lightweight editor focuses on clip trimming rather than multi-track editing. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Choose a video, set start and end times, process the clip, preview the MP4 and download it."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "auto-subtitle-generator",
    "name": "Auto Subtitle Generator",
    "category": "Video",
    "description": "Turn a transcript into timed subtitle captions and download an SRT file.",
    "seoTitle": "Free Auto Subtitle Generator Online | CreatorKit",
    "metaDescription": "Turn a transcript into timed subtitle captions and download an SRT file. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Auto Subtitle Generator is a free online tool designed to help creators complete a focused content workflow. Create a timed subtitle draft from text you provide. The tool splits the transcript into caption segments and distributes them across a chosen duration. It does not automatically transcribe speech from audio or video. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Paste or type your transcript, set the clip duration and words per caption, generate timed captions, edit the text and download the SRT file."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "video-frame-extractor",
    "name": "Video Frame Extractor",
    "category": "Video",
    "description": "Capture still JPG frames from a video at selected timestamps.",
    "seoTitle": "Free Video Frame Extractor Online | CreatorKit",
    "metaDescription": "Capture still JPG frames from a video at selected timestamps. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Video Frame Extractor is a free online tool designed to help creators complete a focused content workflow. Extract still images from a video at a chosen time or at regular intervals. Frame extraction runs locally using FFmpeg WebAssembly. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Upload a video, choose a timestamp or interval, extract frames, preview the images and download them."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "video-compressor",
    "name": "Video Compressor",
    "category": "Video",
    "description": "Reduce video file size with browser-based encoding settings.",
    "seoTitle": "Free Video Compressor Online | CreatorKit",
    "metaDescription": "Reduce video file size with browser-based encoding settings. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Video Compressor is a free online tool designed to help creators complete a focused content workflow. Re-encode a video with a lower bitrate-quality target to create a smaller file. Compression time and output size depend on source footage and device performance. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Upload a video, choose a compression level, start processing, compare file sizes and download the MP4."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "audio-extractor",
    "name": "Audio Extractor",
    "category": "Video",
    "description": "Extract the audio track from a video and save it as a WAV file.",
    "seoTitle": "Free Audio Extractor Online | CreatorKit",
    "metaDescription": "Extract the audio track from a video and save it as a WAV file. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Audio Extractor is a free online tool designed to help creators complete a focused content workflow. Separate the audio stream from a supported video file and export uncompressed WAV audio. Files are processed locally in the browser. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Upload a video containing audio, extract its soundtrack and download the WAV file."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "video-format-converter",
    "name": "Video Format Converter",
    "category": "Video",
    "description": "Convert supported video files to MP4 or animated GIF in your browser.",
    "seoTitle": "Free Video Format Converter Online | CreatorKit",
    "metaDescription": "Convert supported video files to MP4 or animated GIF in your browser. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Video Format Converter is a free online tool designed to help creators complete a focused content workflow. Convert a source video to MP4 or GIF using FFmpeg WebAssembly. Available codecs depend on the browser build and source file; large conversions can take time. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Upload a video, choose MP4 or GIF output, start conversion, preview the result and download it."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "ai-caption-generator",
    "name": "AI Caption Generator",
    "category": "Instagram",
    "description": "Generate editable social caption ideas from a topic, audience and tone.",
    "seoTitle": "Free AI Caption Generator Online | CreatorKit",
    "metaDescription": "Generate editable social caption ideas from a topic, audience and tone. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit AI Caption Generator is a free online tool designed to help creators complete a focused content workflow. Create caption drafts from reusable writing patterns in your browser. Suggestions are generated locally and are not produced by a live AI service or trend feed. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Enter your post topic, choose a platform and tone, generate caption drafts and edit one before copying."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "video-script-generator",
    "name": "Video Script Generator",
    "category": "YouTube",
    "description": "Build a structured video script outline with a hook, key points and closing.",
    "seoTitle": "Free Video Script Generator Online | CreatorKit",
    "metaDescription": "Build a structured video script outline with a hook, key points and closing. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Video Script Generator is a free online tool designed to help creators complete a focused content workflow. Turn a topic and target duration into a practical script outline. The generated structure is a starting draft; add your own facts, examples and voice before recording. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Enter your topic, audience and duration, generate a script outline and customize each section."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "content-ideas-generator",
    "name": "Content Ideas Generator",
    "category": "Instagram",
    "description": "Brainstorm content topics and post angles for a niche or audience.",
    "seoTitle": "Free Content Ideas Generator Online | CreatorKit",
    "metaDescription": "Brainstorm content topics and post angles for a niche or audience. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Content Ideas Generator is a free online tool designed to help creators complete a focused content workflow. Generate a varied list of content prompts from a niche and audience. Ideas are template-based brainstorming suggestions, not live trend predictions. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Enter your niche and audience, choose a content format and generate ideas to refine."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "youtube-tag-generator",
    "name": "YouTube Tag Generator",
    "category": "YouTube",
    "description": "Create relevant YouTube tag ideas from a video topic and keywords.",
    "seoTitle": "Free YouTube Tag Generator Online | CreatorKit",
    "metaDescription": "Create relevant YouTube tag ideas from a video topic and keywords. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit YouTube Tag Generator is a free online tool designed to help creators complete a focused content workflow. Generate a list of related keyword tags from a video topic. Suggestions are brainstorming ideas and do not report search volume, competition or ranking potential. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Enter a video topic and optional keywords, generate tags, review relevance and copy selected tags."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "color-palette-generator",
    "name": "Color Palette Generator",
    "category": "Image",
    "description": "Create a coordinated color palette from a seed color or uploaded photo.",
    "seoTitle": "Free Color Palette Generator Online | CreatorKit",
    "metaDescription": "Create a coordinated color palette from a seed color or uploaded photo. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Color Palette Generator is a free online tool designed to help creators complete a focused content workflow. Generate a five-color palette using color relationships, or sample dominant colors from an uploaded image. Copy individual HEX values for your design work. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Choose a seed color or upload an image, generate a palette, review the swatches and copy HEX codes."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  },
  {
    "slug": "font-pairing-tool",
    "name": "Font Pairing Tool",
    "category": "Image",
    "description": "Explore complementary heading and body font combinations for designs and websites.",
    "seoTitle": "Free Font Pairing Tool Online | CreatorKit",
    "metaDescription": "Explore complementary heading and body font combinations for designs and websites. Try CreatorKit's free browser-based tool.",
    "content": "CreatorKit Font Pairing Tool is a free online tool designed to help creators complete a focused content workflow. Browse curated system-font pairings and preview your own sample text. The tool uses fonts available in common operating systems and does not download font files. The interface is designed for practical use in a modern web browser. Review the output before publishing or sharing it, and keep original copies of important files.",
    "howToUse": [
      "Enter sample text, browse suggested heading and body font pairs, preview them and copy the font-family names."
    ],
    "faqs": [
      {
        "question": "Is this tool free to use?",
        "answer": "Yes. CreatorKit provides this tool without requiring an account. Your device and browser capabilities may affect processing time and supported file sizes."
      },
      {
        "question": "Are my files uploaded to CreatorKit?",
        "answer": "Image and video processing for this tool takes place in your browser. Required processing libraries may be downloaded from a public CDN when the tool is first used."
      },
      {
        "question": "Can I use the result commercially?",
        "answer": "You are responsible for checking that you own or have permission to use the source files, fonts, photos, audio and other material in your final work."
      },
      {
        "question": "Why should I review the output?",
        "answer": "Browser processing and automated suggestions can have limitations. Preview the result, check accuracy and make any needed edits before publishing."
      }
    ],
    "added": "2026-12-17"
  }
,
];

export const categories = ["YouTube", "Instagram", "Image", "Text", "Video"] as const;

export const site = {
  name: "CreatorKit",
  tagline: "Free Tools. Smarter Creation.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "https://creatorkit-three.vercel.app",
};