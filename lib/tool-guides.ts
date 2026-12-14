export type ToolGuide = {
  overview: string;
  bestFor: string[];
  workflow: string[];
  qualityTips: string[];
  limitations: string;
  example: string;
};

export const toolGuides: Record<string, ToolGuide> = {
  "word-counter": {
    overview: "A word count is useful whenever a document, assignment, article or post has a length requirement. The count can change depending on how punctuation, hyphens, numbers and line breaks are treated, so use this result as a practical editing guide and follow the rules of the platform or institution receiving your text.",
    bestFor: ["Checking essay and report length before submission", "Planning blog posts and website copy", "Comparing a draft with a requested word range"],
    workflow: ["Paste the complete draft, including headings, into the text area.", "Review the word and character totals together.", "Use sentence and paragraph counts to spot sections that may be unusually long.", "Make edits and check the totals again before copying your final draft."],
    qualityTips: ["Count the actual text you intend to submit; remove notes and placeholders first.", "Read the draft aloud after shortening it so that edits still sound natural.", "Treat estimated reading time as an approximation, not a guaranteed reading speed."],
    limitations: "Different writing applications may count hyphenated words, contractions and symbols differently. Always use the receiving platform's own count when an exact limit is enforced.",
    example: "A student can paste an essay draft, check whether it falls inside the teacher's requested word range, and then review paragraph length before submission."
  },
  "character-counter": {
    overview: "Character limits matter in profile bios, short captions, titles, forms and advertising copy. A character count may include spaces and punctuation, so checking the total while drafting can prevent text from being cut off when it is pasted into another service.",
    bestFor: ["Checking short social captions and profile descriptions", "Preparing concise titles and text fields", "Comparing a draft with a character limit supplied by a platform"],
    workflow: ["Paste or type the text you want to check.", "Review the character total and whether spaces are included.", "Edit wording that is repetitive or unnecessary.", "Check the final version again after adding hashtags, links or punctuation."],
    qualityTips: ["Leave a small buffer below strict limits in case the destination counts special characters differently.", "Use clear wording instead of removing spaces or punctuation just to reduce the number.", "Check emojis separately because some systems count them as more than one code unit."],
    limitations: "Some platforms count emojis and combined Unicode characters differently. The destination platform's own counter is the final authority for a strict limit.",
    example: "A creator can draft a short profile bio, check its character length, and trim extra wording while keeping the main message clear."
  },
  "hashtag-generator": {
    overview: "CreatorKit's hashtag generator is a keyword-based brainstorming tool for Instagram, TikTok and YouTube. It combines the words in a topic or niche with a small set of platform-related terms to create suggestions you can review and copy. It does not read live trend feeds, measure hashtag popularity or predict how many people will see a post. Treat the output as a first draft and keep only tags that accurately describe the content.",
    bestFor: ["Brainstorming topic-specific tags before publishing a social post", "Finding related wording for a recurring content series", "Preparing a starting list for Instagram, TikTok or YouTube"],
    workflow: ["Enter one clear topic or niche, such as home gardening or beginner photography.", "Choose the platform where the post will appear.", "Select the number of suggestions and generate the list.", "Read each suggestion, remove generic or unrelated tags, and copy only the relevant ones."],
    qualityTips: ["Use a specific subject instead of a broad one-word topic when possible.", "Keep a mix of direct topic terms and useful subtopic phrases.", "Check spelling and make sure each tag has the intended meaning.", "Do not assume a generated tag is currently popular; check the platform itself if trend status matters."],
    limitations: "Suggestions are generated from the words you enter and a small set of platform-related terms. The tool does not access live hashtag trends, search-volume estimates or engagement analytics. Hashtags do not guarantee reach, views or followers, and platform discovery rules can change.",
    example: "Enter home gardening and choose Instagram. The tool can suggest topic tags such as #homegardening, #home, #gardening and #gardeningtips. Review the list, remove anything that does not fit your specific post, and do not treat the suggestions as a live popularity ranking."
  },
  "youtube-title-generator": {
    overview: "A video title should tell viewers what they will get from the video. A generator can help explore different angles, such as a how-to title, a question or a concise description, but the final wording must match the content viewers will actually see.",
    bestFor: ["Brainstorming several title directions for one video", "Making a topic clearer to a first-time viewer", "Creating alternatives before choosing a final title"],
    workflow: ["Enter the real subject and the main takeaway of the video.", "Generate a few title directions.", "Choose the version that describes the video most accurately.", "Remove exaggerated claims and check the title on a small mobile screen."],
    qualityTips: ["Put the main subject near the beginning when it reads naturally.", "Be specific about what the video demonstrates or explains.", "Do not promise results, tests or events that are not in the video."],
    limitations: "Generated titles are suggestions, not performance predictions. No title can guarantee clicks, rankings or views.",
    example: "A tutorial about changing a bicycle tyre could compare a direct how-to title with a beginner-focused title, then use the one that best reflects the actual tutorial."
  },
  "youtube-description-generator": {
    overview: "A clear video description gives viewers context before or after they watch. It can summarize the subject, list useful resources and provide a next step. Generated text should always be checked because the tool cannot independently confirm the details of your video.",
    bestFor: ["Preparing a first draft for a new upload", "Organizing chapters, links and resource notes", "Keeping descriptions consistent across a video series"],
    workflow: ["Enter the topic and the key points covered in the video.", "Generate a draft and check its structure.", "Add accurate links, credits and any relevant timestamps yourself.", "Remove claims or keywords that do not describe the video, then proofread."],
    qualityTips: ["Put the most useful summary near the beginning.", "Use links only when they are relevant and safe for viewers.", "Disclose sponsorships or affiliate relationships where required."],
    limitations: "The generator cannot verify external links, copyright permissions, product claims or current platform rules. Review all details before publishing.",
    example: "For a cooking tutorial, include a short summary, ingredient notes, any relevant source links and timestamps that match the finished video."
  },
  "instagram-bio-generator": {
    overview: "A profile bio is a short introduction that helps visitors understand the account. It works best when it communicates the account's real subject, audience or purpose. Generated options are starting points and should be personalized before they are placed on a public profile.",
    bestFor: ["Drafting a personal or creator profile introduction", "Explaining what a small business offers", "Trying different tones while keeping the message concise"],
    workflow: ["Enter the profile topic, role or service.", "Choose a style that suits the account.", "Generate ideas and keep only details that are true.", "Check the character count and read the bio as a new visitor would."],
    qualityTips: ["Say what the account is about in plain language.", "Use a call to action only if there is a useful next step.", "Avoid unsupported credentials, guarantees or claims."],
    limitations: "Platform profile limits and formatting rules can change. Check the current limit in Instagram before saving the final bio.",
    example: "A local bakery could describe its products, location area and ordering method without adding claims it cannot substantiate."
  },
  "image-compressor": {
    overview: "Image compression reduces the amount of data needed to store or share an image. It can make website uploads and messages easier, but stronger compression may introduce visible artifacts. Compare the preview with the original before deciding which file to keep.",
    bestFor: ["Preparing images for a website upload", "Reducing file size for email or messaging", "Creating lighter copies for online projects"],
    workflow: ["Choose a supported JPG, PNG or WebP image.", "Adjust the available compression setting.", "Preview the result at the size where it will be used.", "Download the compressed copy and keep the original until you are satisfied."],
    qualityTips: ["Start with moderate compression and inspect fine details.", "Avoid repeatedly compressing an already compressed JPEG.", "Use the dimensions required by the destination as well as an appropriate file size."],
    limitations: "Compression results depend on the original format and image content. Smaller files are not always visually identical to the original.",
    example: "A website owner can make a smaller copy of a large photograph, compare text and edges in the preview, and use the copy only if it remains clear."
  },
  "image-resizer": {
    overview: "Resizing changes the pixel dimensions of an image. It is useful when a website, presentation or social platform needs a particular width and height. Resizing does not automatically improve image quality; enlarging a small source can make it look soft.",
    bestFor: ["Preparing images for a website layout", "Matching a requested width and height", "Creating smaller copies for sharing or documents"],
    workflow: ["Select the source image.", "Enter the required width and height.", "Keep the aspect ratio locked when you want to avoid stretching.", "Preview the result and download the resized copy."],
    qualityTips: ["Use the dimensions required by the destination.", "Keep the aspect ratio unless a deliberate crop or stretch is needed.", "Avoid enlarging a very small image if sharp detail is important."],
    limitations: "The output quality depends on the original image and resizing method. A resized image cannot restore detail that was not present in the source.",
    example: "A presentation author can resize a photo to fit a slide while keeping the aspect ratio so that people and objects do not appear stretched."
  },
  "qr-code-generator": {
    overview: "CreatorKit makes static QR code images from plain text or a website URL. You can adjust the image size, foreground and background colors, and error-correction level, then download the result as a PNG. A static code keeps the same encoded content after download; it does not provide destination editing or scan analytics.",
    bestFor: ["Sharing a website or event page on a printed flyer", "Adding a scannable link to a menu, presentation or product insert", "Making a QR image that contains a short piece of text"],
    workflow: ["Copy the complete URL or text you want people to scan.", "Paste it into the Text or URL field.", "Choose an output size, code color, background color and error-correction level.", "Generate the QR code and download the PNG.", "Scan the downloaded image with a phone camera and verify the destination before publishing."],
    qualityTips: ["Use a stable destination URL because the downloaded static code cannot be edited.", "Keep strong contrast between the code and its background.", "Leave a clear margin around the code and avoid stretching the image.", "Test the final PNG at the size and distance people will scan it."],
    limitations: "The generator creates static QR codes only. It does not change a destination after download, create editable redirect links or report scan counts. If the destination URL changes, make a new QR code and replace the old image.",
    example: "An event organizer can paste the official registration page URL, choose a high-contrast color pair, generate and download the PNG, then scan it from a printed test copy before adding it to event posters."
  },
  "youtube-thumbnail-resizer": {
    overview: "A thumbnail is a small preview of a video, so its subject and text should remain understandable at reduced size. This tool prepares an image for a common YouTube thumbnail canvas; check the platform's current upload requirements before publishing.",
    bestFor: ["Preparing a source image for a video thumbnail", "Matching a 16:9 thumbnail canvas", "Creating a consistent size for a channel's uploads"],
    workflow: ["Choose the image you want to use.", "Resize it to the target thumbnail dimensions shown by the tool.", "Inspect the crop, subject placement and file size.", "Download the result and review it at a small display size."],
    qualityTips: ["Keep important faces and text away from the edges.", "Use a clear focal point and readable contrast.", "Check the final image on a phone-sized preview."],
    limitations: "Resizing alone does not design a thumbnail or guarantee clicks. Platform file-size and format requirements can change, so verify them before upload.",
    example: "A creator can prepare a 16:9 image, check that the main subject remains visible after resizing, and then upload it with the video."
  },
  "thumbnail-maker": {
    overview: "A thumbnail combines a clear subject with a short visual message. A useful design should represent the content accurately and remain readable when shown as a small preview. Treat templates and design controls as a starting point, not a substitute for reviewing the finished artwork.",
    bestFor: ["Creating a visual cover for a video", "Making a consistent style for a content series", "Combining a photo, headline and simple background"],
    workflow: ["Choose a canvas or platform format.", "Add an image that you have permission to use.", "Add a short headline and adjust its position and contrast.", "Preview the design at a small size, then download it."],
    qualityTips: ["Use one main idea instead of several competing messages.", "Choose readable text and strong contrast.", "Use original or properly licensed images and avoid misleading visual claims."],
    limitations: "A design tool cannot grant rights to uploaded images or logos. Check the target platform's recommended dimensions and content rules before publishing.",
    example: "For a video explaining a new recipe, use a photo of the finished dish and a short accurate label rather than a dramatic image unrelated to the tutorial."
  },
  "long-video-to-shorts": {
    overview: "A short vertical clip can introduce one useful moment from a longer recording. Good clips usually have a clear beginning and ending, and the selected section should make sense without misleading viewers about the full video.",
    bestFor: ["Creating a short excerpt from a longer recording", "Preparing a vertical preview for a social channel", "Sharing one focused tip or moment from a longer lesson"],
    workflow: ["Choose a video file supported by the browser tool.", "Select the available clip duration and framing options.", "Process the clip and wait for the browser to finish.", "Preview the full output, including sound and framing, before downloading."],
    qualityTips: ["Choose a segment with enough context to be understood.", "Check that important subjects remain inside the vertical frame.", "Use content you own or have permission to edit and share."],
    limitations: "Video processing can use significant device memory and may take time for large files. Browser support and output quality depend on the device, source file and current tool settings.",
    example: "A teacher can select one self-contained explanation from a longer lesson, preview it vertically and share the excerpt with a link to the full lesson."
  },
  "ai-photo-enhancer": {
    overview: "Photo effects can change contrast, color and visual style, but a stronger effect is not always a more accurate image. Keep the original file and compare the edited result at normal viewing size before using it.",
    bestFor: ["Trying different visual treatments on a personal photo", "Preparing an image for a social post", "Making small appearance adjustments to a picture"],
    workflow: ["Select an image from your device.", "Try one available effect or adjustment at a time.", "Compare the preview with the original image.", "Download the version that looks clear and natural for your intended use."],
    qualityTips: ["Avoid excessive sharpening, saturation or contrast.", "Check skin tones and fine details at normal size.", "Keep an unedited copy so that you can return to the original."],
    limitations: "The current feature provides visual effects and image adjustments; it is not a guarantee of true AI reconstruction or recovery of missing detail. Results vary by image.",
    example: "A creator can compare a subtle contrast adjustment with the original photo and choose the version that preserves important details."
  },

  "image-pdf-to-text": {
    overview: "OCR (optical character recognition) identifies printed characters in an image or scanned PDF and turns them into editable text. The source scan strongly affects the result, so document preparation and proofreading are important parts of the workflow.",
    bestFor: ["Extracting text from scanned notes and printed pages", "Making image-based PDF content searchable and editable", "Preparing text for later editing or quotation"],
    workflow: ["Use a sharp, well-lit image or a clear PDF scan.", "Choose the correct recognition language before starting.", "Wait for each PDF page to be processed.", "Review line breaks, punctuation, names and numbers.", "Copy or download the corrected text."],
    qualityTips: ["Prefer straight, high-resolution scans with strong contrast.", "Keep the whole page visible and avoid shadows over text.", "Select the document's actual language; mixed-language pages may need manual correction.", "Proofread tables, columns, handwriting and special characters carefully."],
    limitations: "OCR is not perfect and may misread handwriting, decorative fonts, low-contrast text, tables or complex layouts. The OCR engine and language data are downloaded from a public CDN on first use; recognition itself runs in the browser.",
    example: "A user can select a clear scan, choose English or Urdu recognition, and download the extracted text for editing."
  },
  "image-pdf-converter": {
    overview: "Image-to-PDF conversion places each selected image on its own PDF page. PDF-to-image conversion renders each document page into a raster image. Output resolution and compression affect file size and visual detail.",
    bestFor: ["Combining document photos into one shareable PDF", "Creating image copies of PDF pages", "Preparing page images for presentations or visual review"],
    workflow: ["Select the images in the order you want them to appear in the PDF.", "Choose an appropriate image quality and create the PDF.", "For PDF export, select the source document and output format.", "Choose a rendering resolution that suits your intended use.", "Preview the pages and download the results."],
    qualityTips: ["Use original images rather than screenshots of already compressed images.", "Choose PNG for crisp text and diagrams; JPG can reduce file size for photographs.", "Use a higher render scale when fine print needs to remain legible.", "Keep the original PDF because exported images are raster copies, not editable document text."],
    limitations: "Very large PDFs and high-resolution exports can use substantial browser memory. PDF pages become images and may no longer contain selectable text. Conversion libraries are loaded from a public CDN when needed.",
    example: "A user can combine several photographed pages into one PDF, or export a PDF as separate PNG pages."
  },
};
