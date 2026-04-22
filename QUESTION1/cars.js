//222024857



// Predefined car makes
const carMakes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

// Predefined car objects
const cars = [
  { name: "Cabriolet", type: "Convertible", make: "Ford", img: "images/cabriolet.jpg" },
  { name: "Golf", type: "Hatchback", make: "VW", img: "images/golf.webp" },
  { name: "Corolla", type: "Sedan", make: "Toyota", img: "images/corolla.webp" },
  { name: "A4", type: "Sedan", make: "Audi", img: "images/audi_a4.webp" },
  { name: "C-Class", type: "Sedan", make: "Benz", img: "images/cclass.webp" },
  { name: "X5", type: "SUV", make: "BMW", img: "images/x5.webp" },
  
  { name: "Mustang", type: "Sports Car", make: "Ford", img: "images/mustang.webp" },
  { name: "Hilux", type: "Pickup", make: "Toyota", img: "images/hilux.webp" }
];

let correct = 0;
let total = 0;


const makeList = document.getElementById("make-list");
carMakes.forEach(make => {
  const option = document.createElement("option");
  option.value = make;
  option.textContent = make;
  makeList.appendChild(option);
});


function getRandomCar() {
  return cars[Math.floor(Math.random() * cars.length)];
}


function displayCar(car) {
  document.getElementById("car-name").textContent = car.name;
  document.getElementById("car-type").textContent = car.type;
  const img = document.getElementById("car-img");
  img.src = car.img;
  img.classList.remove("hidden");
}


function initGame() {
  currentCar = getRandomCar();
  displayCar(currentCar);
  document.getElementById("guess-btn").classList.remove("disabled");
}

initGame();


document.getElementById("guess-btn").addEventListener("click", () => {
  const selectedMake = makeList.value;
  total++;
  if (selectedMake === currentCar.make) {
    correct++;
  }
  document.getElementById("correct").textContent = correct;
  document.getElementById("total").textContent = total;

  // New random car
  currentCar = getRandomCar();
  displayCar(currentCar);
});
