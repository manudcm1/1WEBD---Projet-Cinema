import { KEYAPI } from "./config.js"

const baselink = "https://www.omdbapi.com/";

async function requestinfo (para) {
    const url = new URL(baselink);
    url.searchParams.set("apikey", KEYAPI);
    for (const [key, value] of Object.entries(para)) {
        if (value !== undefined && value !== "") {
            url.searchParams.set(key, value);
        }
    };
    const result = await fetch(url);
    if (!result.ok) {
        throw new Error(`Erreur ${result.status}`);
    };
    return result.json();
};

export async function searchMovie (q, page=1, year) {
    const data = await requestinfo({s: q, type: "movie", page, y: year});
    if (data.Response === "False") {
        return {movies: [], total: 0, error: data.Error};
    };
    return {movies: data.Search, total: Number(data.totalResults), error: null};
};

export async function getMovById (id, plot = "short") {
    return requestinfo({i: id, plot});
};

export async function getMovByTt (title, plot = "short") {
    return requestinfo({t: title, plot});
};