(async function () {
	const LIMIT = 151;
	const list = document.getElementById("list");
	const input = document.getElementById("search");
	const btn = document.getElementById("searchBtn");
	const result = document.getElementById("pokemonResult");

	async function searchPokemon(name) {
		const res = await fetch(
			`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name.toLowerCase())}`,
		);
		const p = await res.json();
		const img = p.sprites.other?.["official-artwork"]?.front_default;
		const typesArr = [];

		const types = typesArr.join(",");

		const hpStat = p.stats.find((s) => s.stat.name === "hp");
		const hp = hpStat ? hpStat.base_stat : "";

		result.innerHTML = `
                        <h3>${p.name}</h3>
                        <img src="${img}">
                        <div>Types: ${types}</div>
                        <div>HP: ${hp}</div>
                    `;
	}

	btn.addEventListener("click", () => searchPokemon(input.value));

	async function loadList() {
		const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}`);
		const json = await res.json();
		for (let i = 0; i < json.results.length; i++) {
			const p = json.results[i];
			const option = document.createElement("option");
			option.value = p.name;
			list.appendChild(option);
		}
	}

	await loadList();
})();
