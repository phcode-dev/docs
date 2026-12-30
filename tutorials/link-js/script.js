const button = document.querySelector("button");

button.addEventListener("click", () => {
  const lightIsOn = document.body.classList.toggle("lit");
  button.textContent = lightIsOn ? "Turn off the light" : "Turn on the light";
});
