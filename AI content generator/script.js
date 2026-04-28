let btn1 = document.getElementById("ask");
let btn2 = document.getElementById("summary");
let btn3 = document.getElementById("idea");
let btn4 = document.getElementById("def");
let p = document.getElementById("para")
let input = document.getElementById("input")

btn1.addEventListener("click", ask)



async function ask() {
    let user = input.value;
    try {
        let res = await fetch(
            
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAlPkvCVJDUbvAg5srWiBWeUo2GOo2uNCo",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: user + "give this all in small points not more than 5 sentence"}]
                        }
                    ]
                })
            }
        );
        let data = await res.json()
        let answer = data.candidates[0].content.parts[0].text;
        p.innerText = answer;
    } catch (err) {
        p.innerText = "Error";
        alert("Error")
    }
}







btn2.addEventListener("click", summary)
async function summary() {
    let user = input.value;
    try {
        let res = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAlPkvCVJDUbvAg5srWiBWeUo2GOo2uNCo",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: user + "short summary"}]
                        }
                    ]
                })
            }
        );
        let data = await res.json()
        let answer = data.candidates[0].content.parts[0].text;
        p.innerText = answer;
    } catch (err) {
        p.innerText = "Error";
        alert("Error")
    }
}







btn2.addEventListener("click",idea)

async function idea(){
    let user=input.value;
    try{
        let res=await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAlPkvCVJDUbvAg5srWiBWeUo2GOo2uNCo",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    contents:[
                        {
                            parts:[{text:user+ "give creative ideas"}]
                        }
                    ]
                })
            }
           
        );
        let data=await res.json()
        let answer=data.candidates[0].content.parts[0].text;
        p.innerText=answer;
    }catch(err){
        alert("Error Occured")
    }
}






btn4.addEventListener("click",def)
async function def(){
    let user=input.value;
    try{
        let res=await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAlPkvCVJDUbvAg5srWiBWeUo2GOo2uNCo",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application.json"
                }
            },
            body.JSON.stringify({
                contents:[
                    {
                        parts:[{text:user+ "Give me short definition"}]
                    }
                ]
            })
        );
        let data=await res.json()
        let answer=data.candidates[0].content.parts[0].text;
        p.innerText=answer;
    }catch(err){
        alert("Error Occured")
    }
}




