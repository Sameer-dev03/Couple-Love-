

let btn = document.querySelector("button");
let main = document.querySelector("main");

let arr = [ "I Love You Heena", "I Love You Heena", "I Love You Heena", "I Love You Heena", "I Love You Heena", ]

btn.addEventListener("click", function () {
    let h1 = document.createElement("h1");
    let x = Math.random()*100;
    let y = Math.random()*100;
    let scl = Math.random()*5;
    let rot = Math.random()*360

  let gen = Math.floor(Math.random()*arr.length);

  h1.style.position = "absolute";
  h1.style.top = x + "%";
  h1.style.left = y + "%";
  h1.style.fontSize = scl +"rem";
  h1.style.rotate = rot + "deg";

h1.textContent = arr[gen];

main.appendChild(h1)
   
   

})

