const lienzo = document.getElementById("lienzo");
const originalImage = "url('base.jpg')";

// Cambiar imagen al pasar el mouse
document.querySelectorAll(".opciones img").forEach(img => {
  if (img.id !== "reset") {
    img.addEventListener("mouseover", () => {
      lienzo.style.backgroundImage = `url('${img.dataset.img}')`;
    });
  }
});

// Restaurar imagen
document.getElementById("reset").addEventListener("click", () => {
  lienzo.style.backgroundImage = originalImage;
});
