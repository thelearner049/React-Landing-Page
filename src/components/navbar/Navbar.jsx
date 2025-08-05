import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav container">
      <div className="nav-img">
        <img src="/images/lion.jpg" alt="brand logo" />
      </div>
      <ul>
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </ul>
    </nav>
  );
}
