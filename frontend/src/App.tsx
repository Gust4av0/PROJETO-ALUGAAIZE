import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Home from "./pages/home";
import Usuarios from "./pages/Usuarios";
import Locadoras from "./pages/Locadoras";
import Veiculos from "./pages/Veiculos";
import Categorias from "./pages/Categorias";
import Cadastro from "./pages/Cadastro";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import MinhaConta from "./pages/MinhaConta";

type UserType = {
  nome: string;
  email: string;
};

// 🔐 Rota protegida
function PrivateRoute({ children }: any) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
}

function App() {
  const [user, setUser] = useState<UserType | null>(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const nomeUsuario = localStorage.getItem("nomeUsuario");

    if (token && nomeUsuario) {
      setUser({
        nome: nomeUsuario,
        email: "",
      });
    }

    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          background: "#000",
          color: "#fff",
        }}
      >
        Carregando...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* 🔓 Públicas */}
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/esqueci-senha" element={<ForgotPassword />} />

        {/* 🔐 Privadas */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Layout user={user} isMinimized={isMinimized} setIsMinimized={setIsMinimized}>
                <Home />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/locadoras"
          element={
            <PrivateRoute>
              <Layout user={user} isMinimized={isMinimized} setIsMinimized={setIsMinimized}>
                <Locadoras />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/categorias"
          element={
            <PrivateRoute>
              <Layout user={user} isMinimized={isMinimized} setIsMinimized={setIsMinimized}>
                <Categorias />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/veiculos"
          element={
            <PrivateRoute>
              <Layout user={user} isMinimized={isMinimized} setIsMinimized={setIsMinimized}>
                <Veiculos />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/usuarios"
          element={
            <PrivateRoute>
              <Layout user={user} isMinimized={isMinimized} setIsMinimized={setIsMinimized}>
                <Usuarios />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/minha-conta"
          element={
            <PrivateRoute>
              <Layout user={user} isMinimized={isMinimized} setIsMinimized={setIsMinimized}>
                <MinhaConta
                  user={
                    user || {
                      nome: localStorage.getItem("nomeUsuario") || "",
                    }
                  }
                  setUser={setUser}
                />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* 🔁 Redirecionamentos */}
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    </BrowserRouter>
  );
}

// 📦 Layout com Sidebar
function Layout({ children, user, isMinimized, setIsMinimized }: any) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar
        isMinimized={isMinimized}
        setIsMinimized={setIsMinimized}
        user={user}
      />
      <main className="main-content">{children}</main>
    </div>
  );
}

export default App;