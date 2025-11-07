 const params = new URLSearchParams(window.location.search);
 const id = params.get("id");
 var JSONDetalle = null
 function consumirDetalles(){

        const url = 'https://dragonball-api.com/api/characters/'+id; 
        fetch(url).then(respuesta => respuesta.json())
        .then(JSONDetalle => {
            adicionarContenido(JSONDetalle)
            this.JSONDetalle = JSONDetalle
        });
}
 
 function adicionarContenido(personaje){
            var contenedorImg = document.getElementById('contenedorImagen')
            var img1 = crearImagen(personaje.image, personaje.name, '100', '200')
            adicionarTagAContenedor(img1, contenedorImg)
            var info1 = document.getElementById('info1')
            var nombre = crearTagConTexto('h3', personaje.name)
            var tipo = crearTagConTexto('p', personaje.race +' - '+ personaje.gender + ' - ' + personaje.affiliation)
            tipo.style.color = '#5f798e'
            adicionarTagAContenedor(nombre, info1)
            adicionarTagAContenedor(tipo, info1)
            var baseKI = document.getElementById('baseKI')
            baseKI.innerText = personaje.ki
            var maxKI = document.getElementById('maxKI')
            maxKI.innerText = personaje.maxKi 
            var id = document.getElementById('id')
            id.innerHTML = personaje.id
            var description = document.getElementById('description')
            description.innerText = personaje.description
            var contenedorImg2 = document.getElementById('contenedorimg2')
            var img2 = crearImagen(personaje.originPlanet.image, 'Planeta '+personaje.originPlanet.name, '60', '40')
            adicionarTagAContenedor(img2, contenedorImg2)
            var nombrePlaneta = document.getElementById('nombrePlaneta')
            nombrePlaneta.innerText = personaje.originPlanet.name
            var estadoPlaneta = document.getElementById('estadoPlaneta')
            if(personaje.originPlanet.isDestroyed){
                estadoPlaneta.innerText = 'PLANETA DESTRUIDO'
            }else{
                estadoPlaneta.innerText = 'PLANETA NO DESTRUIDO'
            }
            var descriptionPlaneta = document.getElementById('descriptionPlaneta')
            descriptionPlaneta.innerText = personaje.originPlanet.description
            var tituloTransformaciones = document.getElementById('tituloTransformaciones')
            tituloTransformaciones.innerText = 'Transformaciones de ' + personaje.name
            var transformaciones = personaje.transformations 
                transformaciones.forEach(transformacion => {
                    var divPrincipal = document.getElementById('transformaciones')
                    var div = crearElemento('div')
                    adicionarTagAContenedor(div, divPrincipal)
                    var imagenTranformacion = crearImagen(transformacion.image, transformacion.name , '100', '300' )
                    adicionarTagAContenedor(imagenTranformacion, div )
                    var nombreTransformacion = crearTagConTexto('p', transformacion.name)
                    nombreTransformacion.style.color = '#c5c6c9'
                    adicionarTagAContenedor(nombreTransformacion, div)
                    var ki = crearTagConTexto('p', 'Ki: '+ transformacion.ki)
                    ki.style.color = '#4d5b78'
                    adicionarTagAContenedor(ki, div)

                });

         
 }