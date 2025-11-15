// import { useState } from "react";
// import Link from "next/link";

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <nav className="navbar">
//       <div className="navbar-inner">

//         {/* LEFT — LOGO + TITLE LEFT-ALIGNED */}
//         <div className="logo-left">
//           <img src="/logo.png" alt="Logo" className="navbar-logo" />
//           <div className="logo-subtext">Sanjeev Kumar Production House</div>
//         </div>

//         {/* RIGHT — Desktop Menu */}
//         <div className="nav-links desktop-only">
//           <Link href="/">Home</Link>
//           <Link href="/contact">Contact</Link>
//           <Link href="/reviews">Reviews</Link>   {/* FIXED */}
//           <Link href="/blog">Blog</Link>
//         </div>

//         {/* Mobile Hamburger */}
//         <div
//           className="hamburger mobile-only"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           ☰
//         </div>
//       </div>

//       {/* Mobile Dropdown */}
//       {menuOpen && (
//         <div className="mobile-menu">
//           <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
//           <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
//           <Link href="/reviews" onClick={() => setMenuOpen(false)}>Reviews</Link>  {/* FIXED */}
//           <Link href="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
//         </div>
//       )}
//     </nav>
//   );
// }

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* LEFT — LOGO + TITLE */}
        <div className="logo-left">
          <img src="/logo.png" alt="Logo" className="navbar-logo" />
          <div className="logo-subtext">Sanjeev Kumar Production House</div>
        </div>

        {/* RIGHT — Desktop Menu */}
        <div className="nav-links desktop-only">
          <Link href="/">Home</Link>
          <Link href="/contact">Contact</Link>
          
          {/* ⭐ FIXED — Always use /reviews */}
          <Link href="/reviews">Reviews</Link>

          <Link href="/blog">Blog</Link>
        </div>

        {/* Mobile Hamburger */}
        <div
          className="hamburger mobile-only"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

          {/* ⭐ FIXED MOBILE VERSION ALSO */}
          <Link href="/reviews" onClick={() => setMenuOpen(false)}>Reviews</Link>

          <Link href="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
        </div>
      )}
    </nav>
  );
}
