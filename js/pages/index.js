import { getMovByTt, searchMovie } from "../api.js";
import { movCard } from "../utils.js";

const vogueFilms = [
    "Dune: Part Two",
    "Kung Fu Panda 4",
    "Deadpool & Wolverine",
    "Inside Out 2",
];

const vogueEl = document.getElementById("voguemov");
const vogueMsg = document.getElementById("loadvogue");
const gridEl = document.getElementById("mov2024");
const gridMsg = document.getElementById("load2024");
const loadMoreBtn = document.getElementById("loadmore");

const disp = new Set();
let page = 1;

async function loadTrending() {
    try {
        const movies = await Promise.all(
            vogueFilms.map((title) => getMovByTt(title))
        );
        const valid = movies.filter((m) => m.Response === "True");
        valid.forEach((m) => disp.add(m.imdbID));
        vogueEl.innerHTML = valid.map((m) => movCard(m, m.Plot)).join("");
    } catch (err) {
        vogueMsg.textContent = "Impossible de charger les films.";
        console.error("loadTrending :", err);
        vogueMsg.textContent = "Impossible de charger les films.";
    }
}

async function loadMore() {
    loadMoreBtn.disabled = true;
    try {
        const { movies, total, error } = await searchMovie("movie", page, 2024);
        gridMsg?.remove();
        if (error) {
            loadMoreBtn.hidden = true;
            return;
        }
        const newmov = movies.filter((m) => !disp.has(m.imdbID));
        newmov.forEach((m) => disp.add(m.imdbID));
        gridEl.insertAdjacentHTML("beforeend", newmov.map((m) => movCard(m)).join(""));
        if (page * 10 >= total) loadMoreBtn.hidden = true;
        page++;
    } catch (err) {
        console.error(err);
        gridEl.insertAdjacentHTML("beforeend", "<p class='loadingmess'>Erreur réseau, réessaie.</p>");
    } finally {
        loadMoreBtn.disabled = false;
    }
}

loadMoreBtn.addEventListener("click", loadMore);
loadTrending();
loadMore();