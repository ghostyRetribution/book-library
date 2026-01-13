const library = [];

function Book(title, author, pages) {
	this.title = title;
	this.author = author;
	this.pages = pages;
}

function addBookToLibrary(title, author, pages) {
	const book = new Book(title, author, pages);
	book.id = crypto.randomUUID();
	library.push(book);
}

const addButton = document.getElementById('add-button');
const card = document.querySelectorAll('.card');

const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const pagesInput = document.getElementById('pages');

addButton.addEventListener('click', () => {
	addBookToLibrary(titleInput.value, authorInput.value, pagesInput.value);
	for (let i = 0; i < library.length; i++) {
		const book = library[i];
		card.forEach((card) => {
			card.innerHTML = `title: ${book.title} <br> author: ${book.author} <br> pages: ${book.pages}`;
			event.preventDefault();
		});
	}
});
