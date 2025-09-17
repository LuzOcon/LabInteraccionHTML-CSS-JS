
const saludo1 = document.getElementById("Saludo1");
saludo1.textContent = "Adios";

const h5 = document.getElementById("orange");
h5.style.color = "#dfb258ff";
h5.addEventListener("click", () => {
    h5.style.color = "#4f2d1aff";
});