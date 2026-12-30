const viewer = document.querySelector(".viewer");
const image = viewer.querySelector("img");

for (const artwork of document.querySelectorAll(".artwork")) {
  artwork.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || typeof viewer.showModal !== "function") return;
    event.preventDefault();
    image.src = artwork.href;
    image.alt = artwork.querySelector("img").alt;
    viewer.showModal();
  });
}
viewer.addEventListener("close", () => image.removeAttribute("src"));
