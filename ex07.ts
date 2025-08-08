class Book {
    private title: string;
    private author: string;
    private id: number;

    constructor(title: string, author: string, id: number) {
        this.title = title;
        this.author = author;
        this.id = id;
    }

    getTitle(): string {
        return this.title;
    }

    getAuthor(): string {
        return this.author;
    }

    getId(): number {
        return this.id;
    }

    setTitle(title: string): void {
        this.title = title;
    }

    setAuthor(author: string): void {
        this.author = author;
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    listBooks(): void {
        this.books.forEach(b => {
            console.log(`ID: ${b.getId()}, Title: ${b.getTitle()}, Author: ${b.getAuthor()}`);
        });
    }

    updateBookById(id: number, title: string, author: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setTitle(title);
            book.setAuthor(author);
        }
    }
}

const book1 = new Book("To Kill a Mockingbird", "Harper Lee", 1);
const book2 = new Book("1984", "George Orwell", 2);

const library = new Library();
library.addBook(book1);
library.addBook(book2);

library.listBooks();
library.updateBookById(1, "1984", "George Orwell");
library.listBooks();
