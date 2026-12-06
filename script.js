let prevBtn = document.querySelector(".prev");
let nextBtn = document.querySelector(".next");
let slide = document.querySelectorAll(".slide");

let index = 0;

function change() {
  if (index > slide.length - 1) {
    index = 0;
  } else if (index < 0) {
    index = slide.length - 1;
  }
  slide.forEach((val, inx) => {
    if (index == inx) {
      val.style.display = "block";
    } else {
      val.style.display = "none";
    }
  });
}
change();

nextBtn.addEventListener("click", () => {
  index++;
  change();
});

prevBtn.addEventListener("click", () => {
  index--;
  change();
});
