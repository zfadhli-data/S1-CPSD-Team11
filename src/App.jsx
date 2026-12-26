
import { BrowserRouter, Routes, Route } from "react-router";

import { AuthProvider } from "./context/AuthProvider.jsx";
import { CartProvider } from "./context/CartProvider.jsx";

import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";

import HomePage from "./pages/HomePage.jsx";
import VendorPage from "./pages/VendorPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import { FavouritesPage } from "./features/favourites/index.js";

import DashboardPage from "./pages/DashboardPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import SeedPage from "./pages/SeedPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>

              {/* Public pages */}
              <Route index element={<HomePage />} />

              <Route
                path="vendor/:id"
                element={<VendorPage />}
              />

              <Route
                path="favourites"
                element={<FavouritesPage />}
              />

              <Route
                path="login"
                element={<LoginPage />}
              />

              <Route
                path="register"
                element={<RegisterPage />}
              />

              {/* Signed-in users */}
              <Route element={<ProtectedRoute />}>
                <Route
                  path="cart"
                  element={<CartPage />}
                />

                <Route
                  path="orders"
                  element={<OrdersPage />}
                />
              </Route>

              {/* Vendor only */}
              <Route
                element={
                  <RoleRoute roles={['vendor']} />
                }
              >
                <Route
                  path="dashboard"
                  element={<DashboardPage />}
                />
              </Route>

              {/* Admin only */}
              <Route
                element={
                  <RoleRoute roles={['admin']} />
                }
              >
                <Route
                  path="admin"
                  element={<AdminPage />}
                />

                <Route
                  path="seed"
                  element={<SeedPage />}
                />
              </Route>

              {/* 404 */}
              <Route
                path="*"
                element={<NotFoundPage />}
              />

            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
