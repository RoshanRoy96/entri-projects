const URL = "https://cat-fact.herokuapp.com/facts";
const facts = document.getElementById("facts");
const Btn = document.getElementById("btn");

function getFacts() {
  fetch(URL)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      console.log(data);
      facts.innerHTML = data[0].text;
    });
}

Btn.addEventListener("click", getFacts);
