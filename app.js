// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos =[];

function agregarAmigo(){
    let repeticion=0;
    let nombreAmigo = document.getElementById('amigo').value;
    if(nombreAmigo.length === 0 ){
        alert("Por favor, ingrese un nombre en el campo");
    } else {
        for(let i=0; i<listaAmigos.length;i++){
            if(listaAmigos[i]===nombreAmigo){
                alert("Este nombre ya existe, por favor escribelo diferente para diferenciarlos");
                repeticion=1;
            }
        }
        if(repeticion!=1){
            listaAmigos.push(nombreAmigo);
            actualizarLista('listaAmigos', nombreAmigo);
        }
        document.getElementById('amigo').value = '';
    }
}

function actualizarLista(identificador){
    let elementoHTML = document.querySelector('#' + identificador);
    let listas = "";
    for(let i=0; i<listaAmigos.length;i++){
        listas += "<li>" + listaAmigos[i] + "</li>";
    }
    elementoHTML.innerHTML = listas;
    return;
}

function limpiarListaAmigos(){
    let elementoHTML = document.querySelector('#listaAmigos');
    let listas = "";
    // Como no lo especifica ni el trello o el video este comando lo guardo en caso de que la lista se reinicie cada seleccion
    //while(listaAmigos.length > 0)
    //    listaAmigos.pop(); 
    elementoHTML.innerHTML = listas;
    return;
}

function sortearAmigo(){
    if(listaAmigos.length==0){
        alert("No hay amigos para hacer un sorteo");
        return;
    }
    let amigoSeleccionado =  Math.floor(Math.random()*listaAmigos.length);
    let seleccion = listaAmigos[amigoSeleccionado];
    actualizarSeleccion('resultado',seleccion);
}

function actualizarSeleccion(identificador, seleccion){
    let elementoHTML = document.querySelector('#' + identificador);
    let lista = "<li>El amigo sorteado eees: " + seleccion + "</li>";
    elementoHTML.innerHTML= lista;
    limpiarListaAmigos();
    return;
}