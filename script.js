// Hamburgermeny
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Bokningsformulär
const form = document.querySelector("#bokningsform");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let allOk = true;

    const namn = document.querySelector("#namn");
    const epost = document.querySelector("#epost");
    const datum = document.querySelector("#datum");
    const tid = document.querySelector("#tid");
    const antal = document.querySelector("#antal-personer");
    const bekraftelse = document.querySelector("#bekraftelse");

    // Rensa tidigare meddelanden
    document.querySelector("#namn-fel").textContent = "";
    document.querySelector("#epost-fel").textContent = "";
    document.querySelector("#datum-fel").textContent = "";
    document.querySelector("#tid-fel").textContent = "";
    document.querySelector("#antal-fel").textContent = "";
    bekraftelse.textContent = "";

    // Kontrollera namn
    if (namn.value.trim() === "") {
      document.querySelector("#namn-fel").textContent = "Fyll i ditt namn.";
    }

    // Kontrollera e-post
    if (!epost.validity.valid) {
      document.querySelector("#epost-fel").textContent =
        "Ange en giltig e-postadress.";
    }

    // Kontrollera datum
    if (datum.value === "") {
      document.querySelector("#datum-fel").textContent = "Välj ett datum.";
    }

    // Kontrollera tid
    if (tid.value === "") {
      document.querySelector("#tid-fel").textContent = "Välj en tid.";
    }

    // Kontrollera antal personer
    if (!antal.validity.valid) {
      document.querySelector("#antal-fel").textContent =
        "Ange ett heltal på minst 1 person.";
    }

    // Visa bokningsbekräftelse
    if (form.checkValidity() && namn.value.trim() !== "") {
      bekraftelse.textContent =
        "Tack för din bokning. Varmt välkommen till Kafé Hörnet! Bokningsbekräftelse skickas till angiven email adress";
    }
  });
}
