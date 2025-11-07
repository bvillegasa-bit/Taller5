var urlBase = "https://dragonball-api.com/api"
var JSONDragonBall = null

function consumirAPI() {
    var path = "/characters?limit=100"
    var endPoint = urlBase  + path
    fetch(endPoint).then(respuesta => respuesta.json())
    .then(JSONDragonBall => {
        adicionarDatosContenedor(JSONDragonBall)
        this.JSONDragonBall = JSONDragonBall
        
    })
}

function adicionarDatosContenedor(JSONDragonBall) {
    var personajes = JSONDragonBall.items
    personajes.forEach(personaje => {
        var contenido =document.getElementById('contenido')
        var contenedor = crearElemento('div')
        contenedor.classList.add('contenedor')
        contenedor.style.width = '100'
        var contenedorImg = crearElemento('div')
        adicionarTagAContenedor(contenedor, contenido)
        adicionarTagAContenedor(contenedorImg, contenedor)
        var img = crearImagenConEnlace(personaje.image, personaje.name, '100', '200', personaje.id)
        adicionarTagAContenedor(img, contenedorImg)
        var nombre = crearTagConTexto('h3',personaje.name)
        adicionarTagAContenedor(nombre, contenedor)
        var raza = crearTagConTexto('p', personaje.race +' - '+personaje.gender)
        adicionarTagAContenedor(raza, contenedor)
        var s1 = crearTagConTexto('h4', 'Base KI:')
        adicionarTagAContenedor(s1, contenedor)
        var ki = crearTagConTexto('p', personaje.ki)
        adicionarTagAContenedor(ki, contenedor)
        var s2 = crearTagConTexto('h4', 'Total KI:')
        adicionarTagAContenedor(s2, contenedor)
        var maxKi = crearTagConTexto('p', personaje.maxKi)
        adicionarTagAContenedor(maxKi, contenedor)
        var s3 = crearTagConTexto('h4', 'Afilliation: ')
        adicionarTagAContenedor(s3, contenedor)
        var afiliacion = crearTagConTexto('p', personaje.affiliation)
        adicionarTagAContenedor(afiliacion, contenedor)
        


    });

}


