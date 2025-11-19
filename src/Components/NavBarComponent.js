import React from 'react'

function NavBarComponent() {
  return (
    <nav class="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
        <div class="container-fluid">
            <a class="navbar-brand" href="#">OTT</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarColor01" aria-controls="navbarColor01" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarColor01">
            <ul class="navbar-nav me-auto">
                <li class="nav-item">
                <a class="nav-link active" href="#">Home
                    <span class="visually-hidden">(current)</span>
                </a>
                </li>
                <li class="nav-item">
                <a class="nav-link" href="#">Search</a>
                </li>
                <li class="nav-item">
                <a class="nav-link" href="#">English</a>
                </li>
                <li class="nav-item">
                <a class="nav-link" href="#">My Profile</a>
                </li>
            </ul>
            <form class="d-flex">
                <button className='btn btn-secondary my-2 me-sm-2'>Login</button>
                <button class="btn btn-secondary my-2 me-sm-2" type="submit">Sign Up</button>
            </form>
            </div>
        </div>
    </nav>
  )
}

export default NavBarComponent