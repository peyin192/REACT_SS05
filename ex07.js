var Book = /** @class */ (function () {
    function Book(title, author, id) {
        this.title = title;
        this.author = author;
        this.id = id;
    }
    Book.prototype.getTitle = function () {
        return this.title;
    };
    Book.prototype.getAuthor = function () {
        return this.author;
    };
    Book.prototype.getId = function () {
        return this.id;
    };
    Book.prototype.setTitle = function (title) {
        this.title = title;
    };
    Book.prototype.setAuthor = function (author) {
        this.author = author;
    };
    return Book;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.listBooks = function () {
        this.books.forEach(function (b) {
            console.log("ID: ".concat(b.getId(), ", Title: ").concat(b.getTitle(), ", Author: ").concat(b.getAuthor()));
        });
    };
    Library.prototype.updateBookById = function (id, title, author) {
        var book = this.books.find(function (b) { return b.getId() === id; });
        if (book) {
            book.setTitle(title);
            book.setAuthor(author);
        }
    };
    return Library;
}());
var book1 = new Book("To Kill a Mockingbird", "Harper Lee", 1);
var book2 = new Book("1984", "George Orwell", 2);
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.listBooks();
library.updateBookById(1, "1984", "George Orwell");
library.listBooks();
