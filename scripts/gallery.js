// Gallery Lightbox (Optional Feature)
const galleryImages = document.querySelectorAll(".gallery-container img");
galleryImages.forEach(img => {
  img.addEventListener("click", () => {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = `<img src="${img.src}" alt="Gallery Image">`;
    document.body.appendChild(lightbox);
    lightbox.addEventListener("click", () => lightbox.remove());
  });
});
