
let tabbtn = document.querySelectorAll(".tab-btn")

let tabik = document.querySelectorAll(".tabik")

for (let i = 0; i < tabbtn.length; i++) {
    tabbtn[i].onclick = function () {

        let thisbtn = tabbtn[i]
        for (let k = 0; k < tabbtn.length; k++) {
            tabbtn[k].classList.remove('active')
        }
        thisbtn.classList.add("active")
        // ====================

        let = taba = this.getAttribute("data-tab")
        let = tabba = document.querySelector(taba)
        //  =================================================

        for (let ni6a = 0; ni6a < tabik.length; ni6a++) {
            tabik[ni6a].classList.remove("active")
        }

        tabba.classList.add("active")
        console.log(tabba)


    }
}

let butons = document.querySelectorAll(".more")
// let contant = document.querySelectorAll(".contant")
let mores = document.querySelectorAll(".mores")
let box = document.querySelectorAll(".box")






for (let i = 0; i < butons.length; i++) {
    butons[i].onclick = function () {
        let contant = box[i].querySelector(".contant");
        contant.classList.toggle("active");
    }
}


let Auras = ["https://static.wikia.nocookie.net/sol-rng/images/8/8f/Divinus_coll.gif/revision/latest?cb=20251206090747", "https://static.wikia.nocookie.net/sol-rng/images/b/b7/Floracollectiongif.gif/revision/latest?cb=20250817170819", "https://static.wikia.nocookie.net/sol-rng/images/c/ca/WattCollection.gif/revision/latest?cb=20250615082733", "https://static.wikia.nocookie.net/sol-rng/images/9/9c/WarlockCollection.gif/revision/latest?cb=20250615083213", "https://static.wikia.nocookie.net/sol-rng/images/5/57/Astral_Era9.gif/revision/latest?cb=20240922082515", "https://static.wikia.nocookie.net/sol-rng/images/9/9a/Exotic_Apex_GIF_Collection.gif/revision/latest?cb=20250903124536", "https://static.wikia.nocookie.net/sol-rng/images/a/a8/MatrixRealityCollection.gif/revision/latest?cb=20250305202456", "https://static.wikia.nocookie.net/sol-rng/images/a/a7/EquinoxNewCollection.gif/revision/latest?cb=20250802092429", "https://static.wikia.nocookie.net/sol-rng/images/c/c5/NeferkhafCollection.gif/revision/latest?cb=20250824123906", "https://static.wikia.nocookie.net/sol-rng/images/e/e5/MonarchCollection.gif/revision/latest?cb=20260203121500", "https://static.wikia.nocookie.net/sol-rng/images/2/26/Frostveil_coll.gif/revision/latest?cb=20251222110157"]
console.log(Auras)

let roll = document.querySelector(".img-button")
let inside = document.querySelector(".inside")

roll.onclick = function () {
    let randAura = Math.floor(Math.random()*Auras.length)
    console.log(randAura)


    inside.innerHTML =  `<img src="${Auras[randAura]}" alt="img">`


    inside.style.cssText =
        `
    text-align: center;
    background-color: gray;
    transition:0.5s;

`
}

let boxEquip = document.querySelector(".equip-input") 
let edisni = document.querySelector(".edisni")

boxEquip.oninput = function(){

edisni.style.backgroundColor = boxEquip.value

if (boxEquip.value === "monarch"){
    edisni.style.backgroundImage = "url(https://static.wikia.nocookie.net/sol-rng/images/e/e5/MonarchCollection.gif/revision/latest?cb=20260203121500)"
    edisni.style.backgroundRepeat = "no-repeat"
    edisni.style.backgroundSize = "contain"


}
if (boxEquip.value === "neferkhraf"){
    edisni.style.backgroundImage = "url(https://static.wikia.nocookie.net/sol-rng/images/c/c5/NeferkhafCollection.gif/revision/latest?cb=20250824123906)"
    edisni.style.backgroundRepeat = "no-repeat"
    edisni.style.backgroundSize = "contain"


}
if (boxEquip.value === "reality"){
    edisni.style.backgroundImage = "url(https://static.wikia.nocookie.net/sol-rng/images/a/a8/MatrixRealityCollection.gif/revision/latest?cb=20250305202456)"
    edisni.style.backgroundRepeat = "no-repeat"
    edisni.style.backgroundSize = "contain"


}

if (boxEquip.value === "equinox"){
    edisni.style.backgroundImage = "url(https://static.wikia.nocookie.net/sol-rng/images/a/a7/EquinoxNewCollection.gif/revision/latest?cb=20250802092429)"
    edisni.style.backgroundRepeat = "no-repeat"
    edisni.style.backgroundSize = "contain"


}

if (boxEquip.value === "equinox(phase2)"){
    edisni.style.backgroundImage = "url(https://static.wikia.nocookie.net/sol-rng/images/d/df/EquinoxCollection._%28phase_2_flipbook_issue%29.gif/revision/latest?cb=20260216051520)"
    edisni.style.backgroundRepeat = "no-repeat"
    edisni.style.backgroundSize = "contain"


}


console.log(edisni)

}



