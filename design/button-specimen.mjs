const controls = document.querySelector("#button-controls");
const variant = document.querySelector("#button-variant");
const pigment = document.querySelector("#button-pigment");
const density = document.querySelector("#button-density");
const icon = document.querySelector("#button-icon");
const disabled = document.querySelector("#button-disabled");
const button = document.querySelector("#demo-button");
const buttonIcon = document.querySelector("#demo-icon");
const result = document.querySelector("#button-result");
let count = 0;

function updateSpecimen() {
  button.dataset.variant = variant.value;
  button.dataset.pigment = pigment.value;
  button.dataset.density = density.value;
  buttonIcon.hidden = !icon.checked;
  if (button.disabled !== disabled.checked) {
    button.disabled = disabled.checked;
    result.textContent = button.disabled ? "Button disabled" : "Ready";
  }
}

controls.addEventListener("change", updateSpecimen);
button.addEventListener("click", () => {
  count += 1;
  result.textContent = `Changes applied (${count})`;
});
controls.disabled = false;
updateSpecimen();
