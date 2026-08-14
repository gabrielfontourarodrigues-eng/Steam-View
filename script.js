const steamGamesDatabase = [
    {
        id: 730,
        name: "Counter-Strike 2",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_600x900.jpg",
        genres: ["Ação", "Tiro", "Grátis para Jogar"],
        price: "Grátis",
        rating: "88%",
        description: "Há mais de duas décadas, o Counter-Strike oferece uma experiência competitiva de elite moldada por milhões de jogadores mundialmente.",
        developer: "Valve",
        releaseDate: "27/set/2023"
    },
    {
        id: 570,
        name: "Dota 2",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/library_600x900.jpg",
        genres: ["Estratégia", "MOBA", "Grátis para Jogar"],
        price: "Grátis",
        rating: "82%",
        description: "Todos os dias, milhões de jogadores em todo o mundo entram na batalha como um dos mais de cem heróis do Dota.",
        developer: "Valve",
        releaseDate: "9/jul/2013"
    },
    {
        id: 1091500,
        name: "Cyberpunk 2077",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/library_600x900.jpg",
        genres: ["RPG", "Ação", "Mundo Aberto"],
        price: "R$ 199,90",
        rating: "92%",
        description: "Cyberpunk 2077 é um RPG de ação e aventura em mundo aberto que se passa em Night City, uma megacidade obcecada por poder e modificações corporais.",
        developer: "CD PROJEKT RED",
        releaseDate: "10/dez/2020"
    },
    {
        id: 1593500,
        name: "God of War Ragnarök",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/library_600x900.jpg",
        genres: ["Ação", "Aventura", "RPG"],
        price: "R$ 249,90",
        rating: "94%",
        description: "Kratos e Atreus devem viajar pelos Nove Reinos em busca de respostas enquanto as forças asgardianas se preparam para uma batalha profetizada.",
        developer: "Santa Monica Studio",
        releaseDate: "19/set/2024"
    },
    {
        id: 1245620,
        name: "Elden Ring",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900.jpg",
        genres: ["RPG", "Ação", "Difícil"],
        price: "R$ 229,90",
        rating: "95%",
        description: "LEVANTE-SE, MACULADO. Desvende os mistérios do poder do Anel Prístino no vasto e sombrio mundo das Terras Intermédias.",
        developer: "FromSoftware Inc.",
        releaseDate: "25/fev/2022"
    },
    {
        id: 440,
        name: "Team Fortress 2",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/440/library_600x900.jpg",
        genres: ["Ação", "Tiro", "Grátis para Jogar"],
        price: "Grátis",
        rating: "93%",
        description: "O jogo gratuito mais bem avaliado de todos os tempos! Um dos jogos de ação online mais populares da história.",
        developer: "Valve",
        releaseDate: "10/out/2007"
    },
    {
        id: 271590,
        name: "Grand Theft Auto V",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/library_600x900.jpg",
        genres: ["Ação", "Mundo Aberto"],
        price: "R$ 82,42",
        rating: "87%",
        description: "Quando um malandro de rua, um ladrão de bancos aposentado e um psicopata aterrorizante se envolvem com criminosos, eles precisam desvendar assaltos.",
        developer: "Rockstar North",
        releaseDate: "14/abr/2015"
    },
    {
        id: 105600,
        name: "Terraria",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/library_600x900.jpg",
        genres: ["Sobrevivência", "Sandbox", "Aventura"],
        price: "R$ 32,99",
        rating: "97%",
        description: "Cave, lute, explore, construa! Nada é impossível neste jogo de aventura cheio de ação. O mundo é sua tela.",
        developer: "Re-Logic",
        releaseDate: "16/mai/2011"
    },
    {
        id: 646570,
        name: "Slay the Spire",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/646570/library_600x900.jpg",
        genres: ["Estratégia", "Cartas", "Roguelike"],
        price: "R$ 73,99",
        rating: "97%",
        description: "Combinamos jogos de cartas e roguelikes para criar o melhor construtor de baralhos para um jogador que pudemos.",
        developer: "Mega Crit Games",
        releaseDate: "23/jan/2019"
    },
    {
        id: 413150,
        name: "Stardew Valley",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/library_600x900.jpg",
        genres: ["Simulação", "Rústico", "RPG"],
        price: "R$ 24,99",
        rating: "98%",
        description: "Você herdou o antigo lote de fazenda do seu avó em Stardew Valley. Armado com ferramentas de segunda mão e algumas moedas, você parte para começar sua nova vida.",
        developer: "ConcernedApe",
        releaseDate: "26/fev/2016"
    },
    {
        id: 255710,
        name: "Cities: Skylines",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/255710/library_600x900.jpg",
        genres: ["Simulação", "Estratégia", "Construção"],
        price: "R$ 99,00",
        rating: "93%",
        description: "Cities: Skylines é uma versão moderna dos simuladores de cidades clássicos. O jogo introduz novos elementos de jogabilidade.",
        developer: "Colossal Order Ltd.",
        releaseDate: "10/mar/2015"
    },
    {
        id: 550,
        name: "Left 4 Dead 2",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/550/library_600x900.jpg",
        genres: ["Ação", "Terror", "Zumbis"],
        price: "R$ 32,99",
        rating: "97%",
        description: "Ambientado no apocalipse zumbi, Left 4 Dead 2 (L4D2) é a aguardada sequência do premiado jogo cooperativo número um de 2008.",
        developer: "Valve",
        releaseDate: "17/nov/2009"
    },
    {
        id: 310560,
        name: "Dirt Rally 2.0",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/310560/library_600x900.jpg",
        genres: ["Simulação", "Corrida", "Esportes"],
        price: "R$ 59,99",
        rating: "88%",
        description: "O DiRT Rally 2.0 desafia você a trilhar o seu caminho por uma seleção de locais de rali icônicos de todo o mundo.",
        developer: "Codemasters",
        releaseDate: "25/fev/2019"
    },
    {
        id: 230410,
        name: "Warframe",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/230410/library_600x900.jpg",
        genres: ["Ação", "RPG", "Grátis para Jogar"],
        price: "Grátis",
        rating: "87%",
        description: "Enfrente facções em guerra por um vasto sistema interplanetário sob a orientação da misteriosa Lotus neste RPG de ação espacial.",
        developer: "Digital Extremes",
        releaseDate: "25/mar/2013"
    },
    {
        id: 1174180,
        name: "Red Dead Redemption 2",
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/library_600x900.jpg",
        genres: ["Ação", "Aventura", "Mundo Aberto"],
        price: "R$ 299,90",
        rating: "91%",
        description: "Arthur Morgan e a gangue Van der Linde são fugitivos caçados. Com agentes federais e caçadores de recompensas no seu encalço, a gangue precisa roubar para sobreviver.",
        developer: "Rockstar Games",
        releaseDate: "5/dez/2019"
    }
];

let currentGenreFilter = "Todos";
let currentSearchQuery = "";

const gamesGrid = document.getElementById("games-grid");
const genreListHtml = document.getElementById("genre-list");
const searchInput = document.getElementById("search-input");
const gameCountText = document.getElementById("game-count");
const catalogTitleText = document.getElementById("catalog-title");
const modalOverlay = document.getElementById("modal-overlay");
const modalContent = document.getElementById("modal-content");
const closeModalBtn = document.getElementById("close-modal");

function getUniqueGenres() {
    const genresSet = new Set(["Todos"]);
    steamGamesDatabase.forEach(game => {
        game.genres.forEach(genre => genresSet.add(genre));
    });
    return Array.from(genresSet);
}

function renderGenreSidebar() {
    const genres = getUniqueGenres();
    genreListHtml.innerHTML = "";

    genres.forEach(genre => {
        const li = document.createElement("li");
        li.textContent = genre;

        if (genre === currentGenreFilter) {
            li.classList.add("active");
        }

        li.addEventListener("click", () => {
            document.querySelectorAll("#genre-list li").forEach(el => {
                el.classList.remove("active");
            });

            li.classList.add("active");
            currentGenreFilter = genre;
            filterAndRenderGames();
        });

        genreListHtml.appendChild(li);
    });
}

function filterAndRenderGames() {
    const filteredGames = steamGamesDatabase.filter(game => {
        const matchesGenre = currentGenreFilter === "Todos" || game.genres.includes(currentGenreFilter);
        const matchesSearch = game.name.toLowerCase().includes(currentSearchQuery.toLowerCase());
        return matchesGenre && matchesSearch;
    });

    catalogTitleText.textContent = currentGenreFilter === "Todos" ? "Todos os Jogos" : `Gênero: ${currentGenreFilter}`;
    gameCountText.textContent = `${filteredGames.length} ${filteredGames.length === 1 ? "jogo encontrado" : "jogos encontrados"}`;

    gamesGrid.innerHTML = "";

    if (filteredGames.length === 0) {
        gamesGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 2rem;">Nenhum jogo encontrado para os critérios inseridos.</p>`;
        return;
    }

    filteredGames.forEach(game => {
        const card = document.createElement("article");
        card.classList.add("game-card");

        const tagsHtml = game.genres
            .map(genre => `<span class="tag">${genre}</span>`)
            .join("");

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${game.image}" alt="Capa do jogo ${game.name}">
            </div>
            <div class="card-info">
                <h3>${game.name}</h3>
                <div class="tags-container">
                    ${tagsHtml}
                </div>
                <div class="meta-row">
                    <span class="rating">👍 ${game.rating}</span>
                    <span class="price">${game.price}</span>
                </div>
            </div>
            <div class="card-hover-info">
                <div>
                    <h3 style="margin-bottom: 0.5rem; color: var(--accent-blue);">${game.name}</h3>
                    <p>${game.description}</p>
                </div>
                <button class="details-btn" onclick="openDetailsModal(${game.id})">Mais Detalhes</button>
            </div>
        `;

        gamesGrid.appendChild(card);
    });
}

function openDetailsModal(gameId) {
    const game = steamGamesDatabase.find(g => g.id === gameId);

    if (!game) return;

    modalContent.innerHTML = `
        <img src="${game.image}" alt="${game.name}">
        <div class="modal-body">
            <h2>${game.name}</h2>
            <p><strong>Descrição:</strong> ${game.description}</p>
            <div class="modal-meta-grid">
                <div><strong>Desenvolvedora:</strong> ${game.developer}</div>
                <div><strong>Data de Lançamento:</strong> ${game.releaseDate}</div>
                <div><strong>Avaliação Geral:</strong> ${game.rating} de aprovação</div>
                <div><strong>Preço Original:</strong> ${game.price}</div>
            </div>
            <a href="https://steampowered.com/app/${game.id}" target="_blank" class="steam-link-btn">Ver página oficial na Steam Store ↗</a>
        </div>
    `;

    modalOverlay.classList.add("open");
}

function closeDetailsModal() {
    modalOverlay.classList.remove("open");
}

searchInput.addEventListener("input", (e) => {
    currentSearchQuery = e.target.value;
    filterAndRenderGames();
});

closeModalBtn.addEventListener("click", closeDetailsModal);

modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
        closeDetailsModal();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    renderGenreSidebar();
    filterAndRenderGames();
});
