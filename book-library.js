// const library = [
// 	{
// 		title: 'nano',
// 		author: 'peep',
// 		pages: 123,
// 	},
// 	{
// 		title: 'nano2',
// 		author: 'peep2',
// 		pages: 1000,
// 	},
// ];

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

addButton.addEventListener('click', () => {
	addBookToLibrary('nano', 'peep2', 123);
	for (let i = 0; i < library.length; i++) {
		const book = library[i];
		card.forEach((card) => {
			card.innerHTML = `title: ${book.title} <br> author: ${book.author} <br> pages: ${book.pages}`;
		});
	}
});
