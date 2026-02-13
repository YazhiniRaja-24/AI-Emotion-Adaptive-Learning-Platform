// // // // // import { useState } from "react";
// // // // // import { useNavigate, Link } from "react-router-dom";

// // // // // export default function Login() {
// // // // //   const [email, setEmail] = useState("");
// // // // //   const [password, setPassword] = useState("");
// // // // //   const [loading, setLoading] = useState(false);

// // // // //   const navigate = useNavigate();

// // // // //   const login = async (e) => {
// // // // //     e.preventDefault(); // 🚨 prevent page reload

// // // // //     if (!email || !password) {
// // // // //       alert("Please enter email and password");
// // // // //       return;
// // // // //     }

// // // // //     try {
// // // // //       setLoading(true);

// // // // //       const res = await fetch("http://localhost:5000/api/auth/login", {
// // // // //         method: "POST",
// // // // //         headers: {
// // // // //           "Content-Type": "application/json"
// // // // //         },
// // // // //         body: JSON.stringify({ email, password })
// // // // //       });

// // // // //       const data = await res.json();

// // // // //       if (!res.ok) {
// // // // //         alert(data.message || "Login failed");
// // // // //         setLoading(false);
// // // // //         return;
// // // // //       }

// // // // //       // ✅ Save user info
// // // // //       localStorage.setItem("userId", data.userId);
// // // // //       localStorage.setItem("fullName", data.fullName);

// // // // //       setLoading(false);

// // // // //       // ✅ Navigate to dashboard
// // // // //       navigate("/dashboard");

// // // // //     } catch (err) {
// // // // //       console.error(err);
// // // // //       alert("Server not responding");
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div
// // // // //       style={{
// // // // //         height: "100vh",
// // // // //         display: "flex",
// // // // //         justifyContent: "center",
// // // // //         alignItems: "center",
// // // // //         background: "#f3f4f6"
// // // // //       }}
// // // // //     >
// // // // //       <form
// // // // //         onSubmit={login}
// // // // //         style={{
// // // // //           background: "white",
// // // // //           padding: "40px",
// // // // //           borderRadius: "16px",
// // // // //           width: "380px",
// // // // //           boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
// // // // //         }}
// // // // //       >
// // // // //         <h2 style={{ marginBottom: "25px", textAlign: "center" }}>
// // // // //           Welcome Back 👋
// // // // //         </h2>

// // // // //         <input
// // // // //           type="email"
// // // // //           placeholder="Email"
// // // // //           value={email}
// // // // //           onChange={(e) => setEmail(e.target.value)}
// // // // //           style={{
// // // // //             width: "100%",
// // // // //             padding: "12px",
// // // // //             marginBottom: "15px",
// // // // //             borderRadius: "8px",
// // // // //             border: "1px solid #d1d5db"
// // // // //           }}
// // // // //         />

// // // // //         <input
// // // // //           type="password"
// // // // //           placeholder="Password"
// // // // //           value={password}
// // // // //           onChange={(e) => setPassword(e.target.value)}
// // // // //           style={{
// // // // //             width: "100%",
// // // // //             padding: "12px",
// // // // //             marginBottom: "20px",
// // // // //             borderRadius: "8px",
// // // // //             border: "1px solid #d1d5db"
// // // // //           }}

// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // export default function Login() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const navigate = useNavigate();

// //   const login = () => {
// //     // temporary login (later backend API)
// //     localStorage.setItem("fullName", "Yazhini");
// //     localStorage.setItem("userId", "demo123");

// //     navigate("/dashboard");
// //   };

// //   return (
// //     <div className="page-container">
// //       <div className="card" style={{ maxWidth: "400px", margin: "auto" }}>
// //         <h2>Welcome Back 👋</h2>

// //         <input
// //           placeholder="Email"
// //           style={{ width: "100%", marginTop: "15px" }}
// //           onChange={(e) => setEmail(e.target.value)}
// //         />

// //         <input
// //           type="password"
// //           placeholder="Password"
// //           style={{ width: "100%", marginTop: "15px" }}
// //           onChange={(e) => setPassword(e.target.value)}
// //         />

// //         <button
// //           className="primary-btn"
// //           style={{ width: "100%", marginTop: "20px" }}
// //           onClick={login}
// //         >
// //           Login
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const login = () => {
//     if (!email || !password) {
//       alert("Please enter email and password");
//       return;
//     }

//     // Demo authentication
//     localStorage.setItem("fullName", "Yazhini");
//     localStorage.setItem("userId", "demo123");

//     navigate("/dashboard");
//   };

//   return (
//     <div className="page-wrapper">
//       <div className="glass-card" style={{ maxWidth: "400px", margin: "auto", textAlign:"center" }}>
//         <h2>Welcome Back 👋</h2>

//         <input
//           placeholder="Email"
//           style={{ width: "100%", marginTop: "15px" }}
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           style={{ width: "100%", marginTop: "15px" }}
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button
//           className="primary-btn"
//           style={{ width: "100%", marginTop: "20px" }}
//           onClick={login}
//         >
//           Login
//         </button>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    localStorage.setItem("fullName", "Yazhini");
    localStorage.setItem("userId", "demo123");

    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>Welcome Back 👋</h1>
        <p className="login-sub">
          Continue your adaptive learning journey
        </p>

        <div className="input-group">
          <input
            type="email"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Email Address</label>
        </div>

        <div className="input-group">
          <input
            type="password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <label>Password</label>
        </div>

        <button className="login-btn" onClick={login}>
          Login 🚀
        </button>

        <p className="login-footer">
          New user? <span onClick={() => navigate("/register")}>Create account</span>
        </p>

      </div>
    </div>
  );
}
