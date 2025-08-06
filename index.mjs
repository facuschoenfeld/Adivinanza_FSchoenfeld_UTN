import {input} from "./utils.mjs"

let letras = 
"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

letras = letras.split("")

letras.sort(()=>{
    return Math.random() - 0.5
})

const aleatorio = (letras[Math.round(Math.random() * letras.length - 1)])

console.log(aleatorio)