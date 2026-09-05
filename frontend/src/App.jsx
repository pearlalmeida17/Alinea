import {BrowserRouter ,Routes,Route, Navigate} from "react-router-dom"
import SignUp from "./pages/Signup";
import Login from "./pages/Login";
import { AuthProvider } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import BlogViewer from "./pages/BlogViewer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import AuthCallback from "./pages/AuthCallback";
import Connections from "./pages/Connections";

function App() {
  return (
   <AuthProvider>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/login" element={<Login />}/>
            <Route path="/signup" element={<SignUp/>}/>
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard/>
                
              </ProtectedRoute>
            }/>
            <Route path="/blogs" element={
              <ProtectedRoute>
                <BlogViewer/>
                
              </ProtectedRoute>
            }/>
            <Route path ="/connections" element={
              <ProtectedRoute>
                <Connections/>
              </ProtectedRoute>
            }
            
            />

            
            <Route path = "/auth/callback" element={<AuthCallback/>}/>
        </Routes>
      </BrowserRouter>
   </AuthProvider>
  );
}

export default App;