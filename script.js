let buttons = document.querySelectorAll(".btn");
let string = ""
Array.from(buttons).forEach((ele) => {
    ele.addEventListener("click",(e) =>{
        if(e.target.innerHTML == "="){
            string = eval(string);
            document.querySelector(".input").value = string;
        }else if(e.target.innerHTML == "C"){
            string = ""
            document.querySelector(".input").value = string;
        }
        else if(e.target.innerHTML == "DEL"){
            string = ""
            document.querySelector(".input").value = string;
        }
        else{
            string = string + e.target.innerHTML;
            document.querySelector(".input").value = string;
        }

    })
})

let btn = document.querySelector(".dark-mode");
btn.addEventListener("click",modeChange)
function modeChange(){
    let rdiv = document.querySelector(".row-container");
    let buttons = document.querySelectorAll(".btn");
    let input = document.querySelector(".input");

    if(btn.className === "dark-mode"){
        btn.classList.remove("dark-mode");
        btn.classList.add("light-mode");
        btn.innerText = "Light"
        document.body.style.background = "linear-gradient(48deg,rgba(151, 125, 255, 1) 0%, rgba(242, 230, 238, 1) 100%)";
        rdiv.style.backgroundColor ="white";
        input.style.color = "black";
        input.style.backgroundColor = "#ebecf0"
    }else{
        btn.classList.remove("light-mode");
        btn.classList.add("dark-mode");
        btn.innerText = "Dark";
        document.body.style.background = "linear-gradient(48deg,rgba(0, 51, 255, 1) 0%, rgba(151, 125, 255, 1) 50%, rgba(255, 204, 242, 1) 100%)";
        rdiv.style.backgroundColor ="#2c2c2b";
        input.style.backgroundColor ="#a9a9a9"
    }
}