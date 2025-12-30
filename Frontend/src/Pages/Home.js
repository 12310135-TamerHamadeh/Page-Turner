
import React from 'react'
import '../Styles/Home.css';
import { Link } from 'react-router-dom';
import BookCard from '../Components/BookCard';
import { BooksInfo } from "../Data/BooksInfo";

const Home = () => {

  const featuredBooks = BooksInfo.slice(0, 4)

  return (
    <div className="home">
      <main className="main">
        <section className="hero-section">
          <div className="container">
            <div className="hero-content">
              <h1 className="title">
                Discover Your Next
                <span className="title-accent">Great Read</span>
              </h1>
              <p className="lead">
                Explore thousands of books across all genres. From timeless classics to contemporary bestsellers, find stories that inspire, educate, and entertain.
              </p>
              <div className="hero-actions">
                <Link to="/Books">
                  <button className="btn btn-primary">
                    Browse Collection
                  </button>
                </Link>
                <Link to="/about">
                  <button className="btn btn-white">
                    Learn More
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="featured-books-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">
                Featured Books
              </h2>
              <p className="section-sub">
                Discover our handpicked selection of must-read titles
              </p>
            </div>

            <div className="cards-grid">
              {featuredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>

            <div className="center">
              <Link to="/Books">
                <button className='btn btn-primary-outline'>
                  View All Books
                </button>
              </Link>
            </div>
          </div>
        </section>

        <section className="community-section">
          <div className="container text-center">
            <h2 className="community-title">
              Join Our Reading Community
            </h2>
            <p className="community-sub">
              Get exclusive access to new releases, author interviews, and special discounts
            </p>
            <Link to="/contact">
              <button className='btn btn-white'>
                Get in Touch
              </button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home;
