const url = "https://pokeapi.co/api/v2/pokemon?limit=200";

fetch(url)
    .then(response => response.json())
    .then(async data => {
        const pokemons = data.results;
        const contenedor = document.getElementById('personajes');

        for (const p of pokemons) {
            const info = await fetch(p.url).then(res => res.json());
            const card = document.createElement('div');
            card.classList.add("card");
            card.innerHTML = `
                <img src="${info.sprites.front_default}" alt="${info.name}">
                <h3>${info.name}</h3>
                <p>tipo pincipal: ${info.types[0].type.name}</p>
                <p>Altura: ${info.height}</p>
                <p>Peso: ${info.weight}</p> 
                <p>Ataque: ${info.stats[0].base_stat}</p>
            `;
            contenedor.appendChild(card);
        }
    })
    .catch(error => {
        console.error('Error:', error);
    });