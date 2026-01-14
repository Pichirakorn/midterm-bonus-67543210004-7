class LibraryAPI {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async getAllBooks() {
        const res = await fetch(`${this.baseURL}/books`);
        const result = await res.json();
        return result.data;
    }
}

const api = new LibraryAPI('http://localhost:3000/api');
