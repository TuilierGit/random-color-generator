const body = document.querySelector("body");
let [r, g, b] = [255, 255, 255];
let [lastR, lastG, lastB] = [-1, -1, -1];
let listNumber = 0;

const changeColor = () => {
  [r, g, b] = [
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255),
  ];
  body.style.background = `rgb(${r},${g},${b})`;
  rColor.textContent = r;
  gColor.textContent = g;
  bColor.textContent = b;
};

changeColor();
setInterval(changeColor, 2500);

/////////////////////////////////////////////////////////////
// SAVE PART

const colorList = document.querySelector(".list");

save.addEventListener("click", () => {
  if (lastR !== r && lastG !== g && lastB !== b) {
    colorList.innerHTML += `
      <div 
      class="list-item"
      style="background: rgb(${r},${g},${b});"
      >
        rgb(${r},${g},${b})
      </div>
    `;
    [lastR, lastG, lastB] = [r, g, b];

    ++listNumber;
    if (listNumber > 13) {
      colorList.style.overflowY = "scroll";
    }
  }
});

/////////////////////////////////////////////////////////////
// CLEAN

clean.addEventListener("click", () => {
  colorList.innerHTML = "";
  listNumber = 0;
  colorList.style.overflowY = "hidden";
});
