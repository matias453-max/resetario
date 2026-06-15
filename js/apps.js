document.addEventListener('DOMContentLoaded', () => {
    cargarEtiquetas();
    document.getElementById('etiquetas').addEventListener('change', (e) => {
        const etiquetaSeleccionada = e.target.value;
        cargarRecetas(etiquetaSeleccionada);
    });
});

function cargarEtiquetas() {
    const listaEtiquetas = document.getElementById('etiquetas');
    fetch('https://dummyjson.com/recipes/tags')
        .then(res => res.json())
        .then(etiquetas => {
            etiquetas.forEach(etiqueta => {
                listaEtiquetas.appendChild(new Option(etiqueta, etiqueta));
            });

            cargarRecetas(etiquetas[0]);
        });
}

function cargarRecetas(etiqueta) {
    const listaRecetas = document.getElementById('listaRecetas');

    fetch(`https://dummyjson.com/recipes/tag/${etiqueta}`)
        .then(res => res.json())
        .then(datos => {
            listaRecetas.innerHTML = '';

            datos.recipes.forEach(receta => {
                const tarjetaReceta = document.createElement('div');
                tarjetaReceta.classList.add('card-receta');
                tarjetaReceta.innerHTML = `
                    <img src="${receta.image}" alt="${receta.name}" />
                    <div>
                        <h3>${receta.name}</h3>
                        <p>Dificultad: ${receta.difficulty}</p>
                        <p>ingredients: ${receta.ingredients} min</p>
                        <p>instrutions:  ${receta.instrutions}</p>
                    </div>
                `;

                listaRecetas.appendChild(tarjetaReceta);
            });

            console.log(datos);
        });
}