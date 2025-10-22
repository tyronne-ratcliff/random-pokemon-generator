// Get references to our HTML elements
const pokemonNameElement = document.getElementById('pokemonName');
const pokemonSpriteElement = document.getElementById('pokemonSprite');
const pokemonTypeElement = document.getElementById('pokemonType');
const fetchPokemonBtn = document.getElementById('fetchPokemonBtn');

// Base URL for the PokéAPI
const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';

// Function to fetch Pokémon data
async function fetchPokemon(pokemonId) {
    try {
        // Construct the full API URL for a specific Pokémon
        const url = `${POKEAPI_BASE_URL}${pokemonId}`;

        // 1. Make the GET request to the API
        const response = await fetch(url);

        // 2. Check if the request was successful (status code 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // 3. Parse the JSON response into a JavaScript object
        const data = await response.json();

        // 4. Update the HTML with the fetched data
        displayPokemon(data);

    } catch (error) {
        // Handle any errors that occurred during the fetch operation
        console.error('Could not fetch Pokémon data:', error);
        pokemonNameElement.textContent = 'Failed to load Pokémon.';
        pokemonSpriteElement.style.display = 'none';
        pokemonTypeElement.textContent = 'Type: N/A';
    }
}

// Function to display the Pokémon data on the page
function displayPokemon(data) {
    pokemonNameElement.textContent = data.name;
    pokemonSpriteElement.src = data.sprites.front_default;
    pokemonSpriteElement.alt = data.name;
    pokemonSpriteElement.style.display = 'block'; // Make sure the image is visible

    // Extracting types (a Pokémon can have multiple types)
    const types = data.types.map(typeInfo => typeInfo.type.name);
    pokemonTypeElement.textContent = `Type: ${types.join(', ')}`;
}

// Function to get a random Pokémon ID (PokéAPI has over 1000 Pokémon)
function getRandomPokemonId() {
    // Let's stick to the first 151 for simplicity, or expand as you like!
    return Math.floor(Math.random() * 151) + 1;
}

// Event listener for the button click
fetchPokemonBtn.addEventListener('click', () => {
    pokemonNameElement.textContent = 'Fetching...';
    pokemonSpriteElement.style.display = 'none';
    pokemonTypeElement.textContent = 'Type: Loading...';
    fetchPokemon(getRandomPokemonId());
});

// Initial load: Fetch a random Pokémon when the page loads
document.addEventListener('DOMContentLoaded', () => {
    fetchPokemon(getRandomPokemonId());
});