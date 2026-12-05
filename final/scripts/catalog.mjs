const bookcase = document.getElementById("bookcase")
getBookData()


async function getBookData() {
    try {
        const response = await fetch("../final/data/books.json")
        if (!response.ok) {
            throw new Error(`Data fetch failed with status ${response.status}`)
        }
        else {
            const data = await response.json()
            makeBookCard(data.books)
        }
    }
    catch (error) {
        console.log(Error(error))
        console.log("An error happened")
    }
}

function makeBookCard(books) {
    books.forEach(book => {
        let card = document.createElement("div")
        let title = document.createElement("h2")
        let author = document.createElement("p")
        let published = document.createElement("p")
        let series = document.createElement("p")
        let available = document.createElement("p")
        let genre = document.createElement("p")

        card.classList.add("card")
        card.addEventListener("click", () => {
            displayBookDetails(book)
        })
        title.innerHTML = book.title
        author.innerHTML = `<strong>Author:</strong> ${book.author}`
        published.innerHTML = `<strong>Published:</strong> ${book.published}`
        series.innerHTML = `<strong>Series:</strong> ${book.series.name} Book #${book.series.bookNum}`
        if (book.available == "else") {
            available.innerHTML = `Available Elsewhere`
            available.classList.add("elsewhere")
        }
        else if (book.available) {
            available.innerHTML = `Available`
            available.classList.add("availible")
        }
        else {
            available.innerHTML = `Checked Out`
            available.classList.add("checked-out")
        }
        genre.innerHTML = `<strong>Genre:</strong> ${book.genre}`

        card.appendChild(title)
        card.appendChild(author)
        card.appendChild(published)
        card.appendChild(series)
        card.appendChild(genre)
        card.appendChild(available)
        bookcase.appendChild(card)
    });
}

const bookDetails = document.getElementById("book-details")

function displayBookDetails(book) {
    bookDetails.innerHTML = `<button class="close-modal">X</button>`
    let closeButton = document.querySelector(".close-modal")
    closeButton.addEventListener("click", () => {
        bookDetails.close()
    })
    let title = document.createElement("h3")
    let author = document.createElement("p")
    let published = document.createElement("p")
    let pages = document.createElement("p")
    let series = document.createElement("p")
    let available = document.createElement("p")
    let description = document.createElement("p")
    let genre = document.createElement("p")

    title.innerHTML = book.title
    author.innerHTML = `<strong>Author:</strong> ${book.author}`
    published.innerHTML = `<strong>Published:</strong> ${book.published}`
    series.innerHTML = `<strong>Series:</strong> ${book.series.name} Book #${book.series.bookNum}`
    pages.innerHTML = `<strong>Pages:</strong> ${book.pages}`
    if (book.available == "else") {
        available.innerHTML = `Available Elsewhere`
        available.classList.add("elsewhere")
    }
    else if (book.available) {
        available.innerHTML = `Available`
        available.classList.add("availible")
    }
    else {
        available.innerHTML = `Checked Out`
        available.classList.add("checked-out")
    }
    description.innerHTML = `<strong>Description:</strong> ${book.description}`
    genre.innerHTML = `<strong>Genre:</strong> ${book.genre}`

    bookDetails.appendChild(title)
    bookDetails.appendChild(author)
    bookDetails.appendChild(published)
    bookDetails.appendChild(pages)
    bookDetails.appendChild(series)
    bookDetails.appendChild(description)
    bookDetails.appendChild(genre)
    bookDetails.appendChild(available)

    bookDetails.showModal()
}

bookDetails.addEventListener("click", () => {
    if (event.target === bookDetails) {
        bookDetails.close()
    }
})