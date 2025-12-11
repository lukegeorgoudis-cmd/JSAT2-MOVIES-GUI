// Movie class and data

class Movie {
    constructor(id, title, year, rating) {
        this.id = id;
        this.title = title;
        this.year = year;
        this.rating = rating;
    }
}

let movies = [
    new Movie(305, "Skyfall", 2012, 4.3),
    new Movie(102, "Inception", 2010, 4.8),
    new Movie(501, "Interstellar", 2014, 4.7),
    new Movie(214, "The Matrix", 1999, 4.6),
    new Movie(430, "The Dark Knight", 2008, 4.9)
];


// Render movie list to table

function renderMovieList(list) {
    let tbody = document.getElementById("movieTableBody");
    tbody.innerHTML = "";

    list.forEach(function (movie) {
        let row = document.createElement("tr");

        let idCell = document.createElement("td");
        idCell.textContent = movie.id;
        row.appendChild(idCell);

        let titleCell = document.createElement("td");
        titleCell.textContent = movie.title;
        row.appendChild(titleCell);

        let yearCell = document.createElement("td");
        yearCell.textContent = movie.year;
        row.appendChild(yearCell);

        let ratingCell = document.createElement("td");
        ratingCell.textContent = movie.rating;
        row.appendChild(ratingCell);

        tbody.appendChild(row);
    });
}


// Add movie from form

function addMovieFromForm() {
    let idValue = parseInt(document.getElementById("movieIdInput").value, 10);
    let titleValue = document.getElementById("titleInput").value;
    let yearValue = parseInt(document.getElementById("yearInput").value, 10);
    let ratingValue = parseFloat(document.getElementById("ratingInput").value);

    if (!idValue || !titleValue || !yearValue || isNaN(ratingValue)) {
        alert("Please fill in all fields.");
        return;
    }

    let existing = movies.some(function (movie) {
        return movie.id === idValue;
    });

    if (existing) {
        alert("Movie ID must be unique.");
        return;
    }

    let newMovie = new Movie(idValue, titleValue, yearValue, ratingValue);
    movies.push(newMovie);

    renderMovieList(movies);

    document.getElementById("movieIdInput").value = "";
    document.getElementById("titleInput").value = "";
    document.getElementById("yearInput").value = "";
    document.getElementById("ratingInput").value = "";
}


// Search by ID (sequential search)

function searchMovieById(targetId) {
    for (let i = 0; i < movies.length; i++) {
        if (movies[i].id === targetId) {
            return movies[i];
        }
    }
    return null;
}


// Search by title (contains text)

function searchMoviesByTitle(part) {
    let lower = part.toLowerCase();
    return movies.filter(function (movie) {
        return movie.title.toLowerCase().includes(lower);
    });
}


// Sort by title

function sortByTitleAsc() {
    movies.sort(function (a, b) {
        return a.title.localeCompare(b.title);
    });
    renderMovieList(movies);
}

function sortByTitleDesc() {
    movies.sort(function (a, b) {
        return b.title.localeCompare(a.title);
    });
    renderMovieList(movies);
}


// Event wiring

document.addEventListener("DOMContentLoaded", function () {
    renderMovieList(movies);

    document.getElementById("addMovieButton")
        .addEventListener("click", addMovieFromForm);

    document.getElementById("searchIdButton")
        .addEventListener("click", function () {
            let idValue = parseInt(document.getElementById("searchIdInput").value, 10);
            let resultDiv = document.getElementById("searchResult");

            if (!idValue) {
                resultDiv.textContent = "Please enter a movie ID.";
                return;
            }

            let movie = searchMovieById(idValue);
            if (movie) {
                resultDiv.textContent =
                    "Found: " + movie.id + " - " + movie.title + " (" + movie.year + "), rating " + movie.rating;
            } else {
                resultDiv.textContent = "Movie not found.";
            }
        });

    document.getElementById("searchTitleButton")
        .addEventListener("click", function () {
            let titlePart = document.getElementById("searchTitleInput").value;
            let resultDiv = document.getElementById("searchResult");

            if (!titlePart) {
                resultDiv.textContent = "Please enter part of a title.";
                return;
            }

            let matches = searchMoviesByTitle(titlePart);
            if (matches.length === 0) {
                resultDiv.textContent = "No movies match that title.";
            } else {
                let text = "Matches: " + matches.map(function (movie) {
                    return movie.title + " (" + movie.id + ")";
                }).join(", ");
                resultDiv.textContent = text;
            }
        });

    document.getElementById("sortTitleAscButton")
        .addEventListener("click", sortByTitleAsc);

    document.getElementById("sortTitleDescButton")
        .addEventListener("click", sortByTitleDesc);
});
