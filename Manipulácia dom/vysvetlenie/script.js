const btnModra = document.getElementById("btn-modra");
const btnZelena = document.getElementById("btn-zelena");
const resetFarby = document.getElementById("reset");
let farbaText = document.getElementById("farba-text");
 
function zmenaNaModru() {
    document.body.style.backgroundColor = "#3498db";
    farbaText.textContent = "Modrá";
}
 
 
function zmenaNaZelenu() {
    document.body.style.backgroundColor = "#2ecc71";
    farbaText.textContent = "Zelená";
}
 
function Reset() {
    document.body.style.backgroundColor = "white";
    farbaText.textContent = "Biela";
}
 
btnModra.addEventListener("click", zmenaNaModru)
 
btnZelena.addEventListener("click", zmenaNaZelenu)
 
resetFarby.addEventListener("click", Reset)