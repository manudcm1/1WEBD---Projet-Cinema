import { getMovById } from "../api.js";
import { noHTML, moviePhoto, dateChange } from "../utils.js";

const status = document.getElementById("moviestatus")
const detail = document.getElementById("moviedetail")

const id = new URLSearchParams(window.location.search).get("id");

function clean (val) {
    if (!val || val === "N/A") {
        return "Non communiquée";
    };
    return val;
};

async function init() {
    if (!id) {
        status.textContent = "Aucun film sélectionné..";
        return;
    };
    try {
        const data = await getMovById(id, "full");
        if (data.Response === "False") {
            status.textContent = "Film introuvable.";
            return;
        };

        document.title = `Movea | ${data.Title}`;
        status.remove();

        const ratings = (data.Ratings || [])
            .map((r) => `<span>${noHTML(r.Source)} : ${noHTML(r.Value)}</span>`)
            .join("");

        detail.innerHTML = `
            <div class="moviedetails">
                <div class="movieposter">${moviePhoto(data)}</div>

                <div class="movieinfo">
                    <h1>${noHTML(data.Title)}</h1>

                    <div class="moviemeta">
                        <span>${noHTML(clean(data.Year))}</span>
                        <span>${noHTML(clean(data.Runtime))}</span>
                        <span>${noHTML(clean(data.Rated))}</span>
                    </div>

                    <div class="movierating">
                        ${ratings || "Aucune note disponible."}
                    </div>

                    <section class="moviesection">
                        <h2>Résumé:</h2>
                        <p>${noHTML(clean(data.Plot))}</p>
                    </section>

                    <div class="moviecred">
                        <div>
                            <h2>Genre:</h2>
                            <p>${noHTML(clean(data.Genre))}</p>
                        </div>
                        <div>
                            <h2>Acteurs:</h2>
                            <p>${noHTML(clean(data.Actors))}</p>
                        </div>
                        <div>
                            <h2>Réalisateur:</h2>
                            <p>${noHTML(clean(data.Director))}</p>
                        </div>
                        <div>
                            <h2>Date de sortie DVD:</h2>
                            <p>${noHTML(dateChange(data.DVD))}</p>
                        </div>
                    </div>
                </div>
            </div>`;
    } catch (err) {
        console.error(err);
        status.textContent = "Erreur réseau, réessayez.."
    }
}

init()