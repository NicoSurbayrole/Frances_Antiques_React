export const pagination = (products, renderFunction) => {
    let startIndex = 0;
    let endIndex = 12;
    let currentPage = 1;

    const changePage = (page) => {

        let totalPages = Math.ceil(products.length / 12);

        if (page < 1 || page > totalPages) return;

        startIndex = (page - 1) * 12;
        endIndex = page * 12;
        currentPage = page;

        let productsToRender = products.slice(startIndex, endIndex);
        renderFunction(productsToRender);

        const buttons = document.querySelectorAll("[data-page]");

        buttons.forEach(btn => {
            btn.classList.remove("isActive");
        });

        const activeButton = document.querySelector(`[data-page="${page}"]`);

        if (activeButton) activeButton.classList.add("isActive");

    }

    createPagination(products, (page => {
        changePage(page)
    }))


    const prevButton = document.getElementById("prev")
    const nextButton = document.getElementById("next")

    prevButton.addEventListener("click", () => changePage(currentPage - 1))
    nextButton.addEventListener("click", () => changePage(currentPage + 1))

    changePage(currentPage)
}


const createPagination = (products, callback) => {
    const paginationContainer = document.getElementById("number__pagination")
    let pages = Math.ceil(products.length / 12);

    paginationContainer.innerHTML = "";

    for (let i = 1; i <= pages; i++) {
        if (i === 1) {
            paginationContainer.innerHTML += `<button class="btn__numberPagination isActive" data-page="1">${i}</button>`
        } else {
            paginationContainer.innerHTML += `<button class="btn__numberPagination" data-page=${i}>${i}</button>`
        }
    }

    handlePageClick(paginationContainer, callback)
}

const handlePageClick = (paginationContainer, callback) => {
    const paginationButtons = paginationContainer.querySelectorAll("[data-page]");

    paginationButtons.forEach(button => button.addEventListener("click", (event) => {
        const page = Number(event.currentTarget.dataset.page);
        callback(page);
    }))
}