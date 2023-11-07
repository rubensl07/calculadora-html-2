'use strict'
let contador = 0
const tecla = [9]
let resultado = 0
let funcao = 0
const output = document.getElementById('output')
tecla[0] = document.getElementById('tecla0')
tecla[1] = document.getElementById('tecla1')
tecla[2] = document.getElementById('tecla2')
tecla[3] = document.getElementById('tecla3')
tecla[4] = document.getElementById('tecla4')
tecla[5] = document.getElementById('tecla5')
tecla[6] = document.getElementById('tecla6')
tecla[7] = document.getElementById('tecla7')
tecla[8] = document.getElementById('tecla8')
tecla[9] = document.getElementById('tecla9')
tecla[10] = document.getElementById('teclaMais')
tecla[11] = document.getElementById('teclaMenos')
tecla[12] = document.getElementById('teclaAsterisco')
tecla[13] = document.getElementById('teclaBarra')
tecla[14] = document.getElementById('teclaResultado')




tecla[0].addEventListener('click', function() {
    teclar(0)
})
tecla[1].addEventListener('click', function() {
    teclar(1)
})
tecla[2].addEventListener('click', function() {
    teclar(2)
})
tecla[3].addEventListener('click', function() {
    teclar(3)
})
tecla[4].addEventListener('click', function() {
    teclar(4)
})
tecla[5].addEventListener('click', function() {
    teclar(5)
})
tecla[6].addEventListener('click', function() {
    teclar(6)
})
tecla[7].addEventListener('click', function() {
    teclar(7)
})
tecla[8].addEventListener('click', function() {
    teclar(8)
})
tecla[9].addEventListener('click', function() {
    teclar(9)
})
tecla[10].addEventListener('click', function() {
    
})
tecla[14].addEventListener('click', function() {
    resultar
})
// tecla[5].addEventListener('click', tecla6)
// tecla[6].addEventListener('click', tecla7)
// tecla[7].addEventListener('click', tecla8)
// tecla[8].addEventListener('click', tecla9)
// tecla[9].addEventListener('click', Mais)
// tecla[10].addEventListener('click', Menos)
// tecla[11].addEventListener('click', Asterisco)
// tecla[12].addEventListener('click', Barra)

function teclar(argumento){
    resultado=resultado+argumento.toString()
    output.textContent = resultado
}

function resultar(){
    if (funcao==1){
        
    } else if(funcao==2){

    }
}
