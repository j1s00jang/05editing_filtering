function BookCard({ image, title, author, selected, onSelect, index }) {
    return (
        <div className="book_item">
            <div
                className={`book_card_container ${selected ? "selected" : ""}`}
                id="book_card_container_primary"
                onClick={() => onSelect(index)}
            >
                <div className="book_cover_container">
                    {image ? (
                        <img
                            src={image}
                            alt={title || "Book cover"}
                            className="book_cover"
                        />
                    ) : (
                        <div className="empty_cover"></div>
                    )}
                </div>
                <div className="book_info_container">
                    <p className="book_title_text">{title || ""}</p>
                    <p className="book_author_text">{author || ""}</p>
                </div>
            </div>
        </div>
    );
}

export default BookCard;
