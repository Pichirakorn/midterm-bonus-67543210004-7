function renderBookList(books) {
    const el = document.getElementById('book-list');
    el.innerHTML = books.map(b => `
        <div>
            <h3>${b.title}</h3>
            <p>${b.author}</p>
        </div>
    `).join('');
}
