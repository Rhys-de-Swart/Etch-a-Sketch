let width = 16;

const container = document.querySelector("#container");
const reset = document.querySelector(".reset");
const size = document.querySelector(".size");
const root = document.documentElement;

function addBoxes(width){
    for (let i = 0; i < width**2; i++){
        let box = document.createElement("div");
        box.classList.add("box");
        container.appendChild(box);
}}

function removeBoxes(){
    container.textContent = '';
}

container.addEventListener('mouseover', (event) => {
    let target = event.target;
    if (target.style.backgroundColor == ""){
        target.style.backgroundColor = "#" + ((1 << 24) * Math.random() | 0).toString(16).padStart(6, "0");
    } else if (!(Number(target.style.opacity) === 1)){
        let opacity = Number(target.style.opacity);
        target.style.opacity = opacity + 0.1;
    }
    
})

reset.addEventListener('click', () => {
    const boxes = document.querySelectorAll(".box");
    boxes.forEach(div => {
        console.log(div.style.backgroundColor);
        div.style.backgroundColor = "";
        div.style.opacity = 0;
    })
});

size.addEventListener('click', () => {
    let userInput = Number(prompt("Input the size of grid you would like", "16"));
    if (userInput < 101){
        removeBoxes();
        root.style.setProperty('--size', userInput);
        addBoxes(userInput);
    } else {
        alert("That's too many boxes!");
    }
})

addBoxes(width);