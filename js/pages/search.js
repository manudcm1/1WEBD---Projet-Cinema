import { searchMovie } from "../api.js";
import { movCard } from "../utils.js";

const input = document.getElementById("searchinpt");
const sgrid = document.getElementById("searchgrid")
const status = document.getElementById("statussearch")
const showmore = document.getElementById("searchmore")

let query = "";
let page = 1;
let shownmbr = 0;
let requestid = 0;

showmore.hidden = true;

input.addEventListener("input", () => {
    search(input.value.trim());
});

async function search (txt) {
    query = txt;
    page = 1;
    shownmbr = 0;
    requestid++;
    sgrid.innerHTML = ""
    showmore.hidden = true;

    if (txt === "") {
        status.textContent = "";
        return;
    };
    await load();
};

async function load () {
    const id = ++requestid;
    status.textContent = "Recherche en cours..";
    try {
        const { movies, total, error } = await searchMovie(query, page);
        if (id != requestid) {
            return;
        };
        if (error) {
            if (shownmbr === 0) {
                status.textContent = `Aucun résultat pour "${query}", continuez à écrire le titre.`;
            };
            showmore.hidden = true;
            return;
        };
        sgrid.insertAdjacentHTML("beforeend", movies.map((m) => movCard(m)).join(""));
        shownmbr += movies.length;
        status.textContent = `${total} résultat trouvés pour: "${query}"`;
        showmore.hidden = shownmbr >= total;
    } catch (err) {
        console.error(err);
        if (id === requestid) {
            status.textContent = "Erreur réseau, réessayez..";
        };
    };
};

showmore.addEventListener("click", () => {
    page++;
    load();
});