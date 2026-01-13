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
