
let filas = parseInt(prompt("Dame las filas de tu tablero"));
let columnas = parseInt(prompt("Dame las columnas de tu tablero"));
if (!isNaN(filas) && !isNaN(columnas)){
    let tablero = document.getElementById("tablero")
    let limpiar_lienzo= document.getElementById("btnLimpiar").addEventListener("click",limpiarTablero)
    let color_se= document.getElementById("Color").value;
    //let tamaño = 10;
    let movimientos = document.getElementById("btnmovimientos");
    
    let tableroArray=[]
    for (let f = 0; f<filas;f++){
        tableroArray[f]= []
        for (let c = 0;c<columnas;c++){
            //Todos los cuadrados se inicializan  con el color gris
            tableroArray[f][c] = "lightgray";
        }
    }
    
    //randomizador de patron 
    function patron_secreto(filas,columnas){
            let patron_secreto = [] 
            for (let f = 0; f < filas; f++) {
            let fila = [];
            for (let c = 0; c < columnas; c++) {
                // Genera 0 o 1 aleatorio
                fila.push(Math.random() < 0.5 ? 0 : 1);
            }
            patron_secreto.push(fila);
        }
        return patron_secreto
    }
    console.table(patron_secreto(filas,columnas))
    
    //crear el tablero
    tablero.style.display = "grid";    
    tablero.style.gridTemplateColumns = `repeat(${columnas}, 20px)`;
    tablero.style.gridTemplateRows = `repeat(${filas}, 20px)`;
    //espacio entre los cuadros
    tablero.style.gap = "1px";
    
    document.getElementById("Color").addEventListener("input",(color) => {color_se = color.target.value;})
    
    movimientos.value = 0
    for (let f = 0;f<filas;f++){
        for(let c = 0;c<columnas;c++){
            let cuadro = document.createElement("div");
            cuadro.classList.add("cuadro");
            cuadro.style.backgroundColor= tableroArray[f][c]
            cuadro.addEventListener("click",()=>{
                //cambiar el color si  ya esta pintado de azul
                if(tableroArray[f][c] === color_se){
                    tableroArray[f][c] = "lightgray";
                    cuadro.style.backgroundColor = "lightgray";
                    return;
                }
                tableroArray[f][c] = color_se   
                cuadro.style.backgroundColor = color_se
                movimientos.value++
                //verificarvictoria();
                
            });
            tablero.appendChild(cuadro);
        }
    }
    
    function limpiarTablero() {
        movimientos.value=0
        for (let f = 0;f<filas;f++){
            for(let c = 0;c<columnas;c++){
                tableroArray[f][c] = "lightgray"
            }
        }
        document.querySelectorAll(".cuadro").forEach(cuadro =>{
            cuadro.style.backgroundColor = "lightgray"
        });
    }
    
    
    
    
    // function verificarvictoria(){
    //     let victoria = true
    //     for (let f = 0;f<tamaño;f++){
    //         for (let c = 0;c<tamaño;c++){
    //             var colorcorrecto  = patronSecreto[f][c] === 1 ? "blue":"lightgray"
    //         }
    //     }
    // }
} else {
    alert("¡Porfavor! Colque un valor numerico")
}
