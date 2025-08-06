let scrollContainer = document.querySelector(".gallery");
let backBtn = document.getElementById("back-btn");
let nextBtn = document.getElementById("next-btn");

scrollContainer.addEventListener("wheel", (event) => {
  event.preventDefault();
  scrollContainer.scrollBy({
    left: event.deltaY,
    behavior: "auto",
  });
});

nextBtn.addEventListener("click", () => {
  scrollContainer.scrollBy({
    left: scrollContainer.clientWidth /* use this over value like 500, 900... for more dynamic to screensize */,
    behavior: "smooth",
  });
});
backBtn.addEventListener("click", () => {
  scrollContainer.scrollBy({
    left: -scrollContainer.clientWidth,
    behavior: "smooth",
  });
});
