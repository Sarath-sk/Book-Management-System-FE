import { BrowserRouter, Route, Router, Routes, Navigate } from "react-router-dom";
import SignInPage from "./routes/signInPage";
import SignUpPage from "./routes/SignUpPage";
import Home from "./routes/Home";
import LibraryPage from "./routes/Library";
import DashboardLayout from "./Layouts/DashboardLayout";

function App() {
  const token = localStorage.getItem("token");
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={token?<Home />: <Navigate to="/login" replace />}/>
        <Route path="/" element={token?<DashboardLayout />: <Navigate to="/login" replace />}/>
        <Route path="/login" element={<SignInPage />} />
        <Route path="/register" element={<SignUpPage />} />
        <Route path="/library" element={token?<LibraryPage/>:<Navigate to="/login" replace />}/> */}

        {/* public routes */}
        <Route path="/login" element={<SignInPage />} />
        <Route path="/register" element={<SignUpPage />} />

        {/* Protected routes with dashboard */}
        <Route element={token?<DashboardLayout/>:<Navigate to="/login"/>}>
            <Route index element={<Home/>}/>
            <Route path="/library" element={<LibraryPage/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
