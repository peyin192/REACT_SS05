class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    getTitle(): string {
        return this.title;
    }

    getAuthor(): string {
        return this.author;
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    listBooks(): void {
        console.log("Books in the library:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getTitle()} by ${book.getAuthor()}`);
        });
    }
}
const book1 = new Book("To Kill a Mockingbird", "Harper Lee");
const book2 = new Book("1984", "George Orwell");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.listBooks();