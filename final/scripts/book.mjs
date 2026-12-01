const bookcase = document.getElementById("bookcase")
function makeBookCard(books) {
    books.forEach(book => {
        let card = document.createElement("div")
        let title = document.createElement("h2")
        let author = document.createElement("p")
        let published = document.createElement("p")
        let pages = document.createElement("p")
        let series = document.createElement("p")
        let available = document.createElement("p")
        let description = document.createElement("p")
        let genre = document.createElement("p")

        card.classList.add("card")
        title.innerHTML = book.title
        author.innerHTML = `Author: ${book.author}`
        published.innerHTML = `Published: ${book.published}`
        series.innerHTML = `Series: ${book.series.name} Book #${book.series.bookNum}`
        pages.innerHTML = `Pages: ${book.pages}`
        if (book.available) {
            available.innerHTML = "Availible"
            available.classList.add("availible")
        }
        else {
            available.innerHTML = "Checked Out"
            available.classList.add("checked-out")
        }
        description.innerHTML = `Description: ${book.description}`
        genre.innerHTML = `Genre: ${book.genre}`

        card.appendChild(title)
        card.appendChild(author)
        card.appendChild(published)
        card.appendChild(series)
        card.appendChild(genre)

        bookcase.appendChild(card)
    });
}
export default makeBookCard()