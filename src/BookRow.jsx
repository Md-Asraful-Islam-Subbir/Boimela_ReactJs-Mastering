import PropTypes from "prop-types";

import BookDetails from "./BookDetails";
import FeatureBook from "./FeatureBook";

function BookRow({ book, onFeatureBook }) {
    console.log(book);
    return (
        <div className="p-4 rounded-lg flex items-center justify-between bg-white shadow">
            <BookDetails title={book.title} author={book.author} />
            <FeatureBook book={book} onFeatureBook={onFeatureBook}/>
        </div>
    );
}

BookRow.propTypes = {
    book: PropTypes.object.isRequired,
    onFeatureBook: PropTypes.func.isRequired,
};

export default BookRow;