const library = [];

class Book {
	constructor(title, author, pages) {
		this.title = title;
		this.author = author;
		this.pages = pages;
	}
}

const addButton = document.getElementById('add-button');
const container = document.getElementById('container');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const pagesInput = document.getElementById('pages');
const readInput = document.getElementById('read');

function addBookToLibrary(title, author, pages) {
	const book = new Book(title, author, pages);
	book.id = crypto.randomUUID();
	book.haveRead = '';
	if(readInput.checked) {
		book.haveRead = 'Read';
	} else {
		book.haveRead = 'Have not read';
	}
	library.push(book);
}

addButton.addEventListener('click', () => {
	if (container.children.length < 12) {
		if (titleInput.value === '' || authorInput.value === '' || pagesInput.value === '' || pagesInput.value < 0)  
			alert('Please add a valid book');
		else {
			addBookToLibrary(titleInput.value, authorInput.value, pagesInput.value);
			const card = document.createElement('div');
			const book = library[library.length - 1];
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
						<br>
						${book.haveRead}
					</div>
					<button class="delete-button">Delete Book</button>
				</div>`;

			card.classList.add('card');
			container.appendChild(card);
			event.preventDefault();

			const deleteBtn = card.querySelector('.delete-button');
			deleteBtn.addEventListener('click', () => {
				const index = library.findIndex(b => b.id === book.id);
				if (index !== -1) {
					library.splice(index, 1);
				}
				card.remove();
        	});
		}
	} 
	else {
		alert('Finish the availabe books first!!');
		event.preventDefault();
	}
	titleInput.value = '';
	authorInput.value = '';
	pagesInput.value = '';
});
