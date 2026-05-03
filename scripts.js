const modal = document.querySelector(".modal")
const mascara2 = document.querySelector(".mascara2")
const Avaliaçoes = document.querySelector(".Avaliaçoes")
const mascara3 = document.querySelector(".mascara3")

function modalmost(){
    modal.style.left ='50%'
    mascara2.style.visibility ='visible'
}
function stop(){
    modal.style.left ='-35%'
    mascara2.style.visibility ='hidden'
    
}
function avvas(){
    Avaliaçoes.style.left ='50%'
    mascara3.style.visibility ='visible'
} 
function stop2(){
      Avaliaçoes.style.left ='-100%'
    mascara3.style.visibility ='hidden'
}