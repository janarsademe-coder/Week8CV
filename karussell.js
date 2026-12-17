const nupp = document.querySelector(".initsiaalid");
const pildid = nupp.querySelectorAll("img");
const loendur = document.querySelector("#loendur");
let indeks = 0;

nupp.addEventListener("click", () => {
  pildid[indeks].hidden = true;
  indeks = (indeks + 1) % pildid.length;
  pildid[indeks].hidden = false;
  loendur.textContent = (indeks + 1) + " / " + pildid.length;
});
