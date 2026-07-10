import React from 'react'
import { Link } from 'react-router-dom'

export const BookHeader = () => {
  return (
    <div>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Library App</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div class="navbar-nav">
        <Link class="nav-link" to="/">AddBook</Link>
        <Link class="nav-link" to="/search">SearchBook</Link>
        <Link class="nav-link" to="/Delete">DeleteBook</Link>
        <Link class="nav-link" to="/View">ViewBook</Link>
      </div>
    </div>
  </div>
</nav>
    </div>
  )
}
