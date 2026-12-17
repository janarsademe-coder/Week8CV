function lisaRida(loend, tekst, pealkiri) {
  const rida = document.createElement("li");
  if (pealkiri) {
    const nimi = document.createElement("strong");
    nimi.textContent = pealkiri;
    rida.append(nimi);
  }
  rida.append(tekst);
  document.querySelector(loend).append(rida);
}

async function laeCV() {
  const vastus = await fetch("./cv.json");
  if (!vastus.ok) throw new Error("CV laadimine ebaõnnestus");

  const cv = await vastus.json();
  const taisnimi = cv.nimi + " " + cv.perekonnanimi;
  document.title = taisnimi + " | CV";
  document.querySelector("h1").textContent = taisnimi;
  document.querySelector("#eriala").textContent = cv.eriala + " · " + cv.vanus + " aastat";
  document.querySelector("#minust").textContent = cv.minust;

  for (const kool of cv.haridus) {
    lisaRida(".haridus", kool.kirjeldus, kool.kool);
  }
  for (const too of cv.tookogemus) {
    lisaRida("#tookogemus", too.amet, too.ettevote + " (" + too.aeg + ")");
  }
  for (const oskus of cv.oskused) {
    lisaRida(".oskused", oskus);
  }
  for (const keel of cv.keeled) {
    lisaRida(".oskused", keel.keel + " – " + keel.tase);
  }

  document.querySelector("#telefon").textContent = cv.telefon;
  document.querySelector("#epost").textContent = cv.epost;
  document.querySelector("#asukoht").textContent = cv.asukoht;
  document.querySelector("#cv").hidden = false;
  document.querySelector("#olek").hidden = true;
}

laeCV().catch(() => {
  document.querySelector("#olek").textContent = "CV andmeid ei saanud laadida. Palun värskenda lehte.";
});
