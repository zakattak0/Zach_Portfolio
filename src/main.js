import initScrollAnimations from "./scripts/scrollAnimations";
import initCopyEmail from "./scripts/copyEmail";
import { reveals, motion, smoothScroll } from "./data/animationConfig";

initCopyEmail();

// Wait for the web fonts, so headings are split into words at their final size.
document.fonts.ready.then(() =>
  initScrollAnimations(reveals, motion, smoothScroll),
);
