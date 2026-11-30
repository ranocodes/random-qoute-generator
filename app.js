var data;
let front = true;

const authors = document.querySelectorAll(".author");
const texts = document.querySelectorAll(".text");
const body = document.getElementById("body");
const button = document.querySelectorAll(".new-qoute");
const blockback = document.querySelector(".block-back");
const blockfront = document.querySelector(".block-front");

const authorFront = authors[0];
const authorBack = authors[1];

const textFront = texts[0];
const textBack = texts[1];

const buttonFront = button[0];
const buttonBack = button[1];

const displayQoute = () => {
  let index = Math.floor(Math.random() * data.length);

  let quote = data[index].quote;
  let author = data[index].author;

  if (!author) {
    author = "Anonymous";
  }

  if (front) {
    textFront.innerHTML = quote;
    authorFront.innerHTML = author;
  } else {
    textBack.innerHTML = quote;
    authorBack.innerHTML = author;
  }

  front = !front;
};

fetch("https://dummyjson.com/quotes")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Failed to fetch quotes");
    }

    return response.json();
  })
  .then(function (result) {
    data = result.quotes;
    displayQoute();
  })
  .catch(function (error) {
    console.error("Error:", error);
  });

function newQoute() {
  blockback.classList.toggle("rotateB");
  blockback.classList.toggle("rotateF");

  displayQoute();
}
