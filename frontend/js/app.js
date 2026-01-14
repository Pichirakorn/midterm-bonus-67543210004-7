document.addEventListener('DOMContentLoaded', async () => {
    const books = await api.getAllBooks();
    renderBookList(books);
});
