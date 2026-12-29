let btn = document.querySelector(".btn")
let box_2 = document.querySelector(".box-2")
let text = document.querySelector(".text")
let inp_1 = document.querySelector(".userName")
let inp_2 = document.querySelector(".userSurname")

function f1() {

    if(inp_1.value == "" || inp_2.value == ""){
        alert("Ви нічого не ввели.")
    }else{
                text.innerHTML = inp_1.value +" "+ inp_2.value
           box_2.style.top = 420 + 'px'
    }

}
btn.onclick = f1
