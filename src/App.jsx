import { BrowserRouter, Route, Router, Routes, Navigate } from "react-router-dom";
import SignInPage from "./routes/signInPage";
import SignUpPage from "./routes/SignUpPage";
import Home from "./routes/Home";
import LibraryPage from "./routes/Library";
import DashboardLayout from "./Layouts/DashboardLayout";
import UserDirectoryPage from "./routes/UserDirectory";
import IssuedBooks from "./routes/IssuedBooks";
import SystemSettings from "./routes/SystemSettings";
import ReadingHistory from "./routes/ReadingHistory";
import ProfileSettings from "./routes/ProfileSettings";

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
            <Route path="/explore" element={<LibraryPage/>}/>
            <Route path="/users" element={<UserDirectoryPage/>}/>
            <Route path="/transactions" element={<IssuedBooks/>}/>
            <Route path="/system-settings" element={<SystemSettings/>}/>
            <Route path="/reading-history" element={<ReadingHistory/>}/>
            <Route path="/profile-settings" element={<ProfileSettings/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
