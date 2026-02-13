

// // import { useState } from "react";
// // import { Link } from "react-router-dom";
// // import "../styles/navbar.css";

// // export default function Navbar() {
// //   const [open, setOpen] = useState(false);
// //   const fullName = localStorage.getItem("fullName");

// //   return (
// //     <nav className="navbar">

// //       <div className="logo">AELP</div>

// //       <div className="nav-links">
// //         <Link to="/">Home</Link>
// //         <Link to="/dashboard">Dashboard</Link>
// //         <Link to="/learning">Learning Hub</Link>
// //         <Link to="/quiz">Quiz</Link>
// //       </div>

// //       <div className="profile-section">
// //         <div className="profile-icon" onClick={() => setOpen(!open)}>
// //           👤
// //         </div>

// //         {open && (
// //           <div className="dropdown">
// //             {fullName ? (
// //               <>
// //                 <p>{fullName}</p>
// //                 <button
// //                   onClick={() => {
// //                     localStorage.clear();
// //                     window.location.reload();
// //                   }}
// //                 >
// //                   Logout
// //                 </button>
// //               </>
// //             ) : (
// //               <>
// //                 <Link to="/login">Login</Link>
// //                 <Link to="/register">Register</Link>
// //               </>
// //             )}
// //           </div>
// //         )}
// //       </div>

// //     </nav>
// //   );
// // }

// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaUserCircle } from "react-icons/fa";
// import "../styles/navbar.css";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();
//   const fullName = localStorage.getItem("fullName");

//   const logout = () => {
//     localStorage.clear();
//     setOpen(false);
//     navigate("/");
//   };

//   return (
//     <nav className="navbar">

//       <div className="logo">AELP</div>

//       <div className="nav-links">
//         <Link to="/">Home</Link>
//         <Link to="/dashboard">Dashboard</Link>
//         <Link to="/learning">Learning Hub</Link>
//         <Link to="/quiz">Quiz</Link>
//       </div>

//       <div className="profile-section">
//         <div className="profile-icon" onClick={() => setOpen(!open)}>
//           <FaUserCircle size={30} />
//         </div>

//         {open && (
//           <div className="dropdown">
//             {fullName ? (
//               <>
//                 <p className="username">{fullName}</p>
//                 <button onClick={logout}>Logout</button>
//               </>
//             ) : (
//               <>
//                 <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
//                 <Link to="/register" onClick={() => setOpen(false)}>Register</Link>
//               </>
//             )}
//           </div>
//         )}
//       </div>

//     </nav>
//   );
// }

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "../styles/navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const fullName = localStorage.getItem("fullName");

  const logout = () => {
    localStorage.clear();
    setOpen(false);
    navigate("/");
  };

  return (
    <nav className="navbar">

      <div className="logo">Mentor AI</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/learning">Learning Hub</Link>
        <Link to="/quiz">Quiz</Link>
      </div>

      {/* PROFILE */}
      <div className="profile-section">

        <FaUserCircle
          className="profile-icon"
          onClick={() => setOpen(!open)}
        />

        {open && (
          <div className="dropdown">
            {fullName ? (
              <>
                <p className="username">{fullName}</p>
                <button onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </div>
        )}

      </div>

    </nav>
  );
}
