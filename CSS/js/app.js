const form =
document.getElementById("searchForm");

const input =
document.getElementById("searchInput");

const mediaType =
document.getElementById("mediaType");

const pageInfo =
document.getElementById("pageInfo");

let currentPage = 1;
let currentQuery = "";

form.addEventListener(
    "submit",
    async e => {

        e.preventDefault();

        currentPage = 1;

        currentQuery =
        input.value.trim();

        await performSearch();
    }
);

async function performSearch() {

    try {

        showLoading();

        clearError();

        const response =
        await searchNASA(
            currentQuery,
            mediaType.value,
            currentPage
        );

        renderGallery(
            response.collection.items
        );

        pageInfo.textContent =
        `Página ${currentPage}`;

    }
    catch (error) {

        console.error(error);

        showError(
            "Erro ao buscar dados."
        );

    }
    finally {
        hideLoading();
    }

}

document
.getElementById("nextBtn")
.addEventListener(
"click",
async () => {

currentPage++;

await performSearch();

});

document
.getElementById("prevBtn")
.addEventListener(
"click",
async () => {

if (currentPage > 1) {

currentPage--;

await performSearch();

}

});