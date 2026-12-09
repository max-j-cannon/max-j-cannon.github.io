const contentSections = document.querySelectorAll(".maincontent");
const imageSections = document.querySelectorAll(".mainimages");
const navigationButtons = document.querySelectorAll(".nav-button");
const mobileLayout = window.matchMedia("(max-width: 700px)");

const syncImageScroll = (index) => {
  if (mobileLayout.matches) {
    return;
  }

  const content = contentSections[index];
  const images = imageSections[index];
  const contentScrollRange = content.scrollHeight - content.clientHeight;
  const imageScrollRange = images.scrollHeight - images.clientHeight;
  const progress = contentScrollRange > 0 ? content.scrollTop / contentScrollRange : 0;

  images.scrollTop = progress * imageScrollRange;
};

const showOnly = (index) => {
  contentSections.forEach((section, sectionIndex) => {
    const isActive = sectionIndex === index;
    section.classList.toggle("is-active", isActive);
    section.setAttribute("aria-hidden", String(!isActive));
  });

  imageSections.forEach((section, sectionIndex) => {
    const isActive = sectionIndex === index;
    section.classList.toggle("is-active", isActive);
    section.setAttribute("aria-hidden", String(!isActive));
  });

  navigationButtons.forEach((button, buttonIndex) => {
    if (buttonIndex === index) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  syncImageScroll(index);
};

navigationButtons.forEach((button, index) => {
  button.addEventListener("click", () => showOnly(index));
});

contentSections.forEach((section, index) => {
  section.addEventListener("scroll", () => syncImageScroll(index));
});

imageSections.forEach((section, index) => {
  section.addEventListener("wheel", (event) => {
    if (mobileLayout.matches || event.ctrlKey) {
      return;
    }

    const content = contentSections[index];
    if (content.scrollHeight <= content.clientHeight) {
      return;
    }

    event.preventDefault();
    const delta = event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? event.deltaY * 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? event.deltaY * content.clientHeight
        : event.deltaY;

    content.scrollTop += delta;
  }, { passive: false });
});

window.addEventListener("resize", () => {
  imageSections.forEach((_, index) => syncImageScroll(index));
});

showOnly(0);
