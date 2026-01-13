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
const container = document.getElementById('container');

const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const pagesInput = document.getElementById('pages');

addButton.addEventListener('click', () => {
	if (container.children.length < 12) {
		if (titleInput.value === '' || authorInput.value === '' || pagesInput.value === '' || pagesInput.value < 0)  
			alert('Please add a valid book')
		else {
			addBookToLibrary(titleInput.value, authorInput.value, pagesInput.value);
			const card = document.createElement('div');
			for (let i = 0; i < library.length; i++) {
				const book = library[i];
				card.innerHTML = `
					<div id="card-content">
						<div>
							${book.title} 
							<br>
							by
							<br> 
							${book.author} 
							<br> 
							Numer of Pages: ${book.pages}
						</div>
						<button id="delete-button">Delete Book</button>
					</div>`;

				card.classList.add('card');
				container.appendChild(card);
				event.preventDefault();
			}
		}
	} 
	else {
		alert('Finish the availabe books first!!');
		event.preventDefault()
	}
	// titleInput.value = '';
	// authorInput.value = '';
	// pagesInput.value = '';
});
