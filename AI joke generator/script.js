let p=document.getElementById("container")
let btn=document.getElementById("btn")

btn.addEventListener("click",click);
async function click() {
    let data= await fetch("https://official-joke-api.appspot.com/random_joke")
    let response= await data.json()
    p.innerText=response.setup+response.punchline;
}

