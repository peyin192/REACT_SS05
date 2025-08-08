var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    Book.prototype.getTitle = function () {
        return this.title;
    };
    Book.prototype.getAuthor = function () {
        return this.author;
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
        console.log("Books in the library:");
        this.books.forEach(function (book, index) {
            console.log("".concat(index + 1, ". ").concat(book.getTitle(), " by ").concat(book.getAuthor()));
        });
    };
    return Library;
}());
var book1 = new Book("To Kill a Mockingbird", "Harper Lee");
var book2 = new Book("1984", "George Orwell");
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.listBooks();
