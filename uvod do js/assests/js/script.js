console.log("hello")

const btn = document.getElementById("btn");

console.log(btn)


const text = document.getElementById("text");

if (btn &&text){
    btn.addEventListener("click",() => {
            text.textContent = "Nový obsah, ktorý som zmenil cez JavaScript!"
            document.body.classList.toggle("alt-bg");
    });
}

