
let p = document.getElementById("container");
let btn = document.getElementById("btn");

btn.addEventListener("click", click);

async function click() {
    try {
        let data = await fetch("https://www.affirmations.dev/");
        let response = await data.json();
        p.innerText = response.affirmation;  
    } catch {
        alert("something went wrong");
    }
}