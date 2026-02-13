// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";

// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import Quiz from "./pages/Quiz";
// import LearningHub from "./pages/LearningHub";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />   {/* 🔥 ONLY HERE */}

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/quiz" element={<Quiz />} />
//         <Route path="/learning" element={<LearningHub />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Quiz from "./pages/Quiz";
import LearningHub from "./pages/LearningHub";
import AnimatedBackground from "./components/AnimatedBackground";

function App() {
  return (
    <BrowserRouter>
      <AnimatedBackground />

      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/learning" element={<LearningHub />} />
        </Routes>
      </Layout>

    </BrowserRouter>
  );
}

export default App;