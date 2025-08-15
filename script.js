async function loadCharacters() {
    const res = await fetch("https://dragonball-api.com/api/characters?limit=999");
    const data = await res.json();
    const container = document.getElementById("characters");

    data.items.forEach(char => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div class="card-img">
                <img src="${char.image}" alt="${char.name}">
            </div>
            <div class="card-info">
                <h2>${char.name}</h2>
                <p class="yellow">${char.race} - ${char.gender}</p>
                <p class="orange">Base Ki: ${char.ki}</p>
                <p class="orange">Total Ki: ${char.maxKi}</p>
                <p class="orange">Affiliation: ${char.affiliation}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

loadCharacters();