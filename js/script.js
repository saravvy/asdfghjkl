
console.log("script indlæst")

const besked = document.querySelector("#besked");
console.log(besked.textContent);

const velkommen = document.querySelector("#titel");
velkommen.textContent = "Hej fra JavaScript";
velkommen.style.color ="red";

const knap = document.querySelector("#klik-knap");
knap.addEventListener("click",()=> {
    console.log("knappen blev klikket");
    
})
const knap1 = document.querySelector("#skift-knap");
const status = document.querySelector("#status");
knap1.addEventListener("click",()=> {
    status.textContent = "klikket";
    
    
})  

const felt = document.querySelector("#navn-felt");
const hilsen = document.querySelector("#hilsen");

felt.addEventListener("input", ()=>  {
    hilsen.textContent = "Hej " + felt.value + "!";

})

let antalvarer = 0;


document.querySelector("#plus").addEventListener("click", ()=>{
    antalvarer++
    document.querySelector("#antal").textContent = antalvarer;
    
} )

const felt1 = document.querySelector("#text1");
const knapgem = document.querySelector("#gem-knap");
const visning = document.querySelector("#gemt-kommentar");
const liste = document.querySelector("#kommentar-liste");
const kommentarer = [];

knapgem.addEventListener("click",()=> {
    kommentarer.push(felt.value);
    felt.value = "";
    liste.innerHTML = kommentarer.map(k => `<li>${k}</li>`).join("")
    
})  



