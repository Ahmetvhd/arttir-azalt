let  value = document.querySelector("#deger")
let azaltBtn = document .querySelector("#azalt")
let arttirBtn = document.querySelector("#arttir")
let resetBtn = document.querySelector("#reset")
let artiBes = document.querySelector("#artiBes")
let eksiBes =document.querySelector("#eksiBes")

let sayi = 0;

// Sayi değerini ekrana yazdır
value.textContent = sayi
value.style.color = "gold"

// Ekranı güncelle
 function ekraniGüncelle() {
    value.textContent = sayi
    renkGuncelle()
 }

// Renk kontrolü
function renkGuncelle() {
    if(sayi > 15 ){
        value.style.color = "darkcyan"
    }else if(sayi === 0){
        value.style.color = "gold"
    }else if(sayi > 0){
        value.style.color = "cyan"
    }else if(sayi < -15){
        value.style.color = "crimson"
    }
    else{
        value.style.color = "tomato"
    }
    
}

// Arttır butonu
arttirBtn.addEventListener("click",  () => {
    sayi += 1
    ekraniGüncelle()
}
)

// Azalt butonu
azaltBtn.addEventListener("click",  () => {
    sayi -= 1
    ekraniGüncelle()
})

// Reset butonu
resetBtn.addEventListener("click",  () => {
    sayi = 0
    ekraniGüncelle()
})

// +5 Arttır butonu
artiBes.addEventListener("click", () => {
    sayi += 5
    ekraniGüncelle()
})

// -5 eksilt butonu 
eksiBes.addEventListener("click", () => {
    sayi -= 5
    ekraniGüncelle()
})