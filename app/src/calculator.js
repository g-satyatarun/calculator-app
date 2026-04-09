let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        if(button.innerText === "="){
            display.value = eval(display.value);
        }

        else if(button.innerText === "C"){
            display.value = "";
        }

        else{
            display.value += button.innerText;
        }

    });
});