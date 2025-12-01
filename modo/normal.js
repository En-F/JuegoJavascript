document.getElementById("atras").addEventListener("click", () => window.location.href = "index.html");



var filas = 8
var columnas = 8
var tablero = document.getElementById("tablero");
document.getElementById("btnLimpiar").addEventListener("click",limpiarTablero);
document.getElementById("btnComprobar").addEventListener("click",verificarvictoria);
var color_correcto = "green"; 
var color_incorrecto = "blue"; 
var mo = document.getElementById("btnmovimientos");
var mo_res = document.getElementById("btnmovimientos_res");
var mostrar = document.getElementById("btcu");
var cu_res = 0
var cur_ini = 0

var tableroArray=[]
for (let f = 0; f<filas;f++){
    tableroArray[f]= []
    for (let c = 0;c<columnas;c++){
        tableroArray[f][c] = "lightgray";
    }
}

//randomizador de patron 
function generadorPatronSecreto(){
        let patron_secreto = [] 
        for (let f = 0; f < filas; f++) {
        let fila = [];
        for (let c = 0; c < columnas; c++) {
            const valor =Math.random() < 0.2 ? 0 : 1;
            fila.push(valor);
            console.log(valor)

            if (valor === 1) {
                    cu_res++;
                }
        }
        patron_secreto.push(fila);
    }
    return patron_secreto
}

var patronSecreto = generadorPatronSecreto()
console.table(patronSecreto)

tablero.style.display = "grid";    
tablero.style.gridTemplateColumns = `repeat(${columnas}, 20px)`;
tablero.style.gridTemplateRows = `repeat(${filas}, 20px)`;
tablero.style.gap = "1px";

mo_res.value = 68
mo.value = 0
mostrar.value = `${cur_ini}/${cu_res}`
let juego_ter = false
for (let f = 0;f<filas;f++){
    for(let c = 0;c<columnas;c++){
        let cuadro = document.createElement("div");
        cuadro.classList.add("cuadro");
        cuadro.style.backgroundColor= tableroArray[f][c]
        
        cuadro.addEventListener("click",()=>{
            
            if (!juego_ter){

                if(tableroArray[f][c] === color_correcto){
                    return;    
                }

                if(tableroArray[f][c] === color_incorrecto){
                    tableroArray[f][c] = "lightgray";
                    cuadro.style.backgroundColor = "lightgray";
                    return;
                }
                

                if(patronSecreto[f][c] === 1 ){
                    tableroArray[f][c] = color_correcto
                    cur_ini++
                    mostrar.value = `${cur_ini}/${cu_res}`
                } else {
                    tableroArray[f][c] = color_incorrecto
                }

                cuadro.style.backgroundColor = tableroArray[f][c]
                mo.value++
                mo_res.value--


                if (mo_res.value == 0){
                    document.getElementById("mensaje").innerHTML= "Has alcanzado en número máximo de intentos";
                    juego_ter = true
                }
            }
        });
        tablero.appendChild(cuadro);
    }
}

function limpiarTablero() {
    juego_ter = false
    mo.value=0
    mo_res.value=68
    cur_ini = 0
    mostrar.value = `${cur_ini}/${cu_res}`

    for (let f = 0;f<filas;f++){
        for(let c = 0;c<columnas;c++){
            tableroArray[f][c] = "lightgray"
        }
    }
    document.querySelectorAll(".cuadro").forEach(cuadro =>{
        cuadro.style.backgroundColor = "lightgray" 
    });
}


function verificarvictoria(){
    let patron_secreto = patronSecreto
    let victoria = true
    let texto = "";
    for (let f = 0;f<filas;f++){
        for (let c = 0;c<columnas;c++){
            let colorcorrecto  = patron_secreto[f][c] === 1 ? "green":"lightgray"
            if (tableroArray[f][c] !== colorcorrecto){
                victoria = false;
            }
        }   
    }
    texto = victoria ? "¡Has ganado!" : "¡Sigue intentando!";
    document.getElementById("mensaje").innerHTML=texto
}
