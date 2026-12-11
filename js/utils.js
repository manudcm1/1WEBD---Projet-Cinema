export function noHTML(text = "") {
    let convertedTxt = String(text);
    convertedTxt = convertedTxt.replace(/&/g, "&amp;");
    convertedTxt = convertedTxt.replace(/</g, "&lt;");
    convertedTxt = convertedTxt.replace(/>/g, "&gt;");
    convertedTxt = convertedTxt.replace(/"/g, "&quot;");
    return convertedTxt;
};

export function moviePhoto (mov) {
    if (mov.Poster && mov.Poster !== "N/A") {
        return `<img src="${noHTML(mov.Poster)}" alt="Affiche de ${noHTML(mov.Title)}" loading="lazy">`;
    };
    return `<div class="noposter">!! Pas d'affiche pour ce film !!</div>`;
};

export function dateChange (date) {
    if (!date || date === "N/A") {
        return "Date non communiquée";
    }
    const months = {
        Jan: "01",
        Feb: "02",
        Mar: "03",
        Apr: "04",
        May: "05",
        Jun: "06",
        Jul: "07",
        Aug: "08",
        Sep: "09",
        Oct: "10",
        Nov: "11",
        Dec: "12",
    };
    const [day, month, year] = date.split(" ");
    return `${day.padStart(2, "0")}/${months[month]}/${year}`;
};

export function movCard (mov, sum) {
    let res = "";
    if (sum !== undefined) {
        if (sum !== "N/A") {
            res = `<p>${noHTML(sum)}</p>`;
        };
    };

    return `
    <article class="movcard">
        ${moviePhoto(mov)}
        <div class="movinfo">
            <h3>${noHTML(mov.Title)}</h3>
            ${res}
            <a class="movlink" href="movie.html?id=${encodeURIComponent(mov.imdbID)}">En savoir Plus</a>
        </div>
    </article>`;
};