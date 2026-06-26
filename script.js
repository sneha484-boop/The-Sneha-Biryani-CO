// CART COUNTER

let cartCount = 0;

const cartNumber = document.querySelector(".cart span");

const buttons = document.querySelectorAll(".card button");

buttons.forEach((btn) => {

btn.addEventListener("click", () => {

cartCount++;

cartNumber.innerText = cartCount;

btn.innerText = "Added ✓";

btn.style.background = "green";

setTimeout(() => {

btn.innerText = "Add To Cart";
btn.style.background = "#ff9800";

},1500);

});

});

// STICKY NAVBAR COLOR CHANGE

window.addEventListener("scroll", () => {

const header = document.querySelector("header");

if(window.scrollY > 100){

header.style.background = "#111";

}else{

header.style.background = "rgba(0,0,0,.75)";

}

});

// SCROLL REVEAL

const reveals = document.querySelectorAll(
".about-card,.card,.review-card"
);

window.addEventListener("scroll", reveal);

function reveal(){

let windowHeight = window.innerHeight;

reveals.forEach((element)=>{

let top = element.getBoundingClientRect().top;

if(top < windowHeight - 100){

element.style.opacity = "1";

element.style.transform = "translateY(0)";

}

});

}

reveals.forEach((item)=>{

item.style.opacity = "0";
item.style.transform = "translateY(60px)";
item.style.transition = ".8s";

});

// BACK TO TOP BUTTON

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.classList.add("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY > 400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});

// DARK MODE

const darkBtn = document.createElement("button");

darkBtn.innerHTML="🌙";

document.body.appendChild(darkBtn);

darkBtn.classList.add("darkBtn");

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});