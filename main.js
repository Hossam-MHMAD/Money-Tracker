const warning_msg = document.querySelector("p.warnings-msg")

const saving_div = document.querySelector(".savings");
const wants_div = document.querySelector(".wants");
const needs_div = document.querySelector(".needs");

function filling_html_with_data(user_data, container) {
  container.querySelector(".faisal h3").textContent = user_data.faisal + " L.E";
  container.querySelector(".easypay h3").textContent = user_data.easypay + " L.E";
  container.querySelector(".wallet h3").textContent = user_data.wallet + " L.E";
  container.querySelector(".envelope h3").textContent = user_data.envelope + " L.E";
}

async function load_data() {
  const response = await fetch("data.json");

  if (!response.ok) {
    console.log("Cant Load Data!!")
    warning_msg.textContent = "Cant Load data.json!!";
  }

  warning_msg.textContent = ""; // reset

  const data = await response.json();

  const user_data = data.user_data;

  filling_html_with_data(user_data.savings, saving_div)
  filling_html_with_data(user_data.wants, wants_div)
  filling_html_with_data(user_data.needs, needs_div)
}


load_data()