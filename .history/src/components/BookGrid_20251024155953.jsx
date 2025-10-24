import BookCard from "./BookCard";
import NewBookButton from "./NewBookButton";
import PublisherFilter from "./PublisherFilter";
import { Button } from "./SimpleButtons";

function BookGrid({
    books,
    allBooks,
    onAddBook,
    onSelectBook,
    onDeleteSelected,
    onEditBook,
    onUpdateBook,
    editingBook,
    onFilterChange,
}) {
    return (
        <div>
            <PublisherFilter
                books={allBooks}
                onFilterChange={onFilterChange}
            />
            <div className="all_btn_grid">
                <div className="new_book_grid">
                    <NewBookButton
                        onAddBook={onAddBook}
                        onUpdateBook={onUpdateBook}
                        editingBook={editingBook}
                    />
                    <div className="edit_delete_btns">
                        <Button
                            edit
                            onClick={onEditBook}
                        >
                            Edit
                        </Button>
                        <Button
                            delete
                            onClick={onDeleteSelected}
                        >
                            Delete
                        </Button>
                    </div>
                </div>

                <div className="book_list">
                    {books.map((book, index) => (
                        <BookCard
                            key={index}
                            id="book_card_container_primary"
                            {...book}
                            index={index}
                            onSelect={onSelectBook}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default BookGrid;
