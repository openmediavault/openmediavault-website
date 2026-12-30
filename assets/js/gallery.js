// PhotoSwipe for images in galleries and news posts. The full image is the link target, if there is one.
import * as params from "@params";

const CONTAINERS = ".omv-gallery, .omv-post-content";

// Images linking to anything but an image file keep their link.
const isZoomable = (img) => {
  const link = img.closest("a");
  return !img.classList.contains("nozoom") && (!link || /\.(png|jpe?g|gif|webp|avif)$/i.test(link.pathname));
};

// PhotoSwipe needs the image size. The thumbnail size is a placeholder until the full image is loaded.
const toSlide = (img) => ({
  src: img.closest("a")?.href || img.currentSrc || img.src,
  msrc: img.currentSrc || img.src,
  width: img.naturalWidth || 1280,
  height: img.naturalHeight || 800,
  // Markdown images keep their title as figcaption, with an empty alt.
  alt: img.alt || img.closest("figure")?.querySelector("figcaption")?.textContent || "",
  element: img,
  thumbCropped: getComputedStyle(img).objectFit === "cover",
});

const setSize = (slide, image) => {
  if (!image.naturalWidth || (slide.width === image.naturalWidth && slide.height === image.naturalHeight)) return false;
  slide.width = image.naturalWidth;
  slide.height = image.naturalHeight;
  return true;
};

let opening = false;

const open = async (images, index) => {
  opening = true;
  try {
    const slides = images.map(toSlide);
    // Load the clicked image first, so the opening animation has the right size.
    const first = new Image();
    first.src = slides[index].src;
    const [{ default: PhotoSwipe }] = await Promise.all([import(params.photoswipe), first.decode().catch(() => {})]);
    setSize(slides[index], first);

    const pswp = new PhotoSwipe({ dataSource: slides, index, bgOpacity: 0.85 });
    pswp.on("loadComplete", ({ content }) => {
      if (setSize(content.data, content.element)) pswp.refreshSlideContent(content.index);
    });
    pswp.on("uiRegister", () => {
      pswp.ui.registerElement({
        name: "omv-caption",
        appendTo: "root",
        onInit: (el) => pswp.on("change", () => (el.textContent = pswp.currSlide.data.alt)),
      });
    });
    pswp.init();
  } finally {
    opening = false;
  }
};

document.addEventListener("click", (event) => {
  // Modified clicks keep their browser meaning, e.g. "open in new tab".
  if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  // A keyboard "click" targets the link, not the image inside it.
  const img = event.target.closest("img") || event.target.closest("a")?.querySelector("img");
  const container = img?.closest(CONTAINERS);
  if (!container || !isZoomable(img)) return;

  event.preventDefault();
  if (opening) return;
  // A gallery inside a post is its own set of slides.
  const images = [...container.querySelectorAll("img")].filter((other) => other.closest(CONTAINERS) === container && isZoomable(other));
  open(images, images.indexOf(img)).catch(() => {
    // PhotoSwipe failed to load: follow the link the click was kept from.
    const link = img.closest("a");
    if (link) location.href = link.href;
  });
});
