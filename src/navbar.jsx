import "./Navbar.css";

function Navbar() {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">
          🏋️ Gym Member Directory
        </div>

        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/members">Members</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>

      <div className="hero">
        <h1>Welcome to Gym Member Directory</h1>

        <p>
          Manage gym members quickly and efficiently.
          Add, Update, Delete and View member details
          through an easy-to-use management system.
        </p>

        <button>Get Started</button>
      </div>
    </div>
  );
}

export default Navbar;