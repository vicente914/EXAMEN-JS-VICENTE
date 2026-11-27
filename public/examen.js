//Autor: Vicente Gabriel Piñar Ojeda

//Ejercicio1
const restaurantes = [
    {nombre: 'Pizzeria Mario', direccion: 'granada', web: 'https://pizzeria-mario.com', imagenes: ['https://imagenes-local', 'https://imagenes-comida']},
    {nombre: 'Hamburguesas Paquito', direccion: 'malaga', web: 'https://hamburguesas-paquito.com', imagenes: ['https://imagenes-local', 'https://imagenes-comida']},
    {nombre: 'Pizerria Dylan', direccion: 'granada', web: 'https://pizzeria-dylan.com', imagenes: ['https://imagenes-local', 'https://imagenes-comida']},
];




function ejercicio1(){
    let tabla = document.createElement('table');
    tabla.id = "tablaRestaurantes";
    
    let cabecera = document.createElement('tr');
    tabla.appendChild(cabecera);
    
    for(let atributo in restaurantes[0]){
        let celda = document.createElement('th');
        cabecera.appendChild(celda);
        celda.innerHTML = atributo;
    }
        
    
    for(let restaurante of restaurantes){
        let fila = document.createElement('tr');
        tabla.appendChild(fila);
        for(let atributo in restaurante){
            let celda = document.createElement('td');
            fila.appendChild(celda);
            celda.innerHTML = restaurante[atributo];
        }
    }

    document.body.appendChild(tabla);

    return tabla;
    
}




//Ejercicio2
function ejercicio2(nombre, direccion, web, idTabla){
    let restaurante = {
        nombre: nombre,
        direccion: direccion,
        web: web,
    }

    let nuevaFila = document.createElement('tr');
    idTabla.appendChild(nuevaFila);
    for(atributo in restaurante){
        let celda = document.createElement('td');
        nuevaFila.appendChild(celda);
        celda.innerHTML = restaurante[atributo];
    }

    idTabla.appendChild(nuevaFila);

}


//Ejercicio 3
function ejercicio3(posicion, idTabla){
    
}


//Ejercicio 4
function ejercicio4(texto){
    const medidorMayus = new RegExp("[A-Z]");
    const medidorMinus = new RegExp("[a-z]");
    const medidorEspec = new RegExp("[-@#_]");
    resultado = true;
    if(texto.length < 12){
        resultado = false;
    }

    if(!medidorMayus.test(texto)){
        resultado = false;
    }

    if(!medidorMinus.test(texto)){
        resultado = false;
    }

    if(!medidorEspec.test(texto)){
        resultado = false
    }

    return resultado;
}


//Ejercicio 5
function ejercicio5(datos, idContenedor){
    const lista = document.createElement('ol');
    lista.id = idContenedor;

    for(let dato of datos){
        let campo = document.createElement('li');
        lista.appendChild(campo);
        campo.innerHTML = dato;

        if(Array.isArray(dato)){
            for(subDato of dato){
                let subLista = document.createElement('ol');
                lista.appendChild(subLista);
                let subCampo = document.createElement('li');
                subLista.appendChild(subCampo);
                subCampo.innerHTML = subDato;
            }
        }

    }

    return lista;
}