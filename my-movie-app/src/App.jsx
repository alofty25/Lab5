import React ,{ useState }from 'react';
import ReactDOM from "react-dom";
import './style.css'
import icon from './no-recording.png';

function Stats({moviesCount, avgRating, commentsCount}){
    return(
        <div className="stats-bar">
        <div className="stat-item">
            <span className="stat-label">Movies <br></br> Watched</span>
            <span className="stat-value">{moviesCount}</span>
        </div>
            <div className="stat-item">
                <span className="stat-label">Average Rating</span>
                <span className="stat-value">{avgRating}</span>
            </div>
            <div className="stat-item">
                <span className="stat-label">Reviews Left</span>
                <span className="stat-value">{commentsCount}</span>
            </div>
        </div>
    )
}



function AddForm({onAddMovie}){
    const [title, setTitle] = useState("");
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    function addMovie() {
    if(!title) return;
    onAddMovie(title, rating, comment);
    setTitle("");
    setRating(0);
    setComment("");
    }
    return(
        <div className="add-form">
        <div className="add-form-title">Add a movie</div>
            <div className="form-row">
                <input type="text" placeholder="Movie title...." id="movie-title" value={title} onChange={(e) => setTitle(e.target.value)}/>
                <button className="btn-add" onClick={addMovie}>+ ADD</button>

            </div>
            <div className="rating-row">
                <div className="star-input-group">
                    {[5,4,3,2,1].map(n => (
                        <button
                            key={n}
                            type="button"
                            className={`star-btn ${rating >= n ? 'active' : ''}`}
                            onClick={() => setRating(n)}
                            aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
                        >★</button>
                    ))}
                </div>

            </div>

            <textarea className="textarea" placeholder="Write a review" value={comment} onChange={(e) => setComment(e.target.value)}/>
        </div>
    )
}
function Watchlist({movies, onRemoveMovie }){

    if (movies.length === 0) return(
    <div className="empty-state">
        <img src={icon} className ="empty-icon" alt="No icon found"></img>
        <br></br>
        <div className="empty-text">Add movies to your watchlist to see them here</div>
    </div>)

    return(
        <div className="movie-list">
            {movies.map(movie => (<div className="movie-card">
                <div className="card-main">
                    <div className="movie-title">
                        {movie.title}
                    </div>
                    <div className="movie-date">watched on {movie.date}</div>
                    <div className="star-display" aria-label={`${movie.rating} stars`}>
                        {"⭐".repeat(movie.rating)}
                        <span className="star-empty">{"✩".repeat(5-movie.rating)}</span>
                    </div>
                    <button className="btn-remove" onClick={() => onRemoveMovie(movie)}>✕</button>
                    <div className="movie-review">{movie.comment}</div>
                </div>
            </div>))}

    </div>)
}

class Movie {
    constructor(title, rating, comment = '', date =Date.now()) {
        this.title = title;
        this.rating = rating;
        this.comment = comment;
        this.date = date;
    }
    setTitle(title) {
        this.title = title;
    }
    setRating(rating) {
        this.rating = rating;
    }
    setComment(comment) {
        this.comment = comment;
    }
}

function App() {
    const [movies, setMovies] = useState([]);
    const  moviesCount = movies.length;
    const  avgRating = movies.length? movies.reduce((acc, movie) => acc + movie.rating, 0) / movies.length: 0;
    const  commentsCount = movies.filter(movie => movie.comment !== "").length;

    function addMovie(title, rating, comment) {
        const newMovie = new Movie(title, rating, comment);
        setMovies([...movies, newMovie]);
    }
    function removeMovie(movie) {
        setMovies(movies.filter(m => m!==movie))
    }
    return (
        <div className="app-wrapper">
            <div className="app-header">
                <div className="app-title">Cinema<span>track</span></div>
                <div className="app-subtitle">A simple app to track your movie watchlist</div>
                <div className="divider"></div>
            </div>
                <Stats moviesCount={moviesCount} avgRating={avgRating} commentsCount={commentsCount}/>
                <AddForm onAddMovie={addMovie}/>
            <div className="section-heading"> Your watchlist <span className="section-count">{moviesCount} Movies</span> </div>
                <Watchlist movies={movies} onRemoveMovie={removeMovie} />

        </div>
    )
}

export default App;