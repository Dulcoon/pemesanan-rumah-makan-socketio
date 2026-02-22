import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import CashierDashboard from "./pages/CashierDashboard";
import CashierOrderHistory from "./pages/CashierOrderHistory";
import HomeCustomer from "./pages/cust/HomeCustomer";
import MenuPage from "./pages/cust/MenuPage";
import Cart from "./pages/cust/Cart";
import OrderStatus from "./pages/cust/OrderStatus";
import OrderHistory from "./pages/cust/OrderHistory";
import UsersManagement from "./pages/Users/UsersManagement";
import MenuManagement from "./pages/Menu/MenuManagement";
import MenuDetail from "./pages/Menu/MenuDetail";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import RoleRoute from "./components/auth/RoleRoute";

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Public Customer Pages */}
          <Route index path="/" element={<HomeCustomer />} />
          <Route
            path="/menu/:restaurantId/:tableId"
            element={<MenuPage />}
          />
          <Route path="/cart" element={<Cart />} />
          <Route path="/status" element={<OrderStatus />} />
          {/* <Route path="/order-history" element={<OrderHistory />} /> */}

          {/* Protected Dashboard Layout */}
          <Route element={<AppLayout />}>

            {/* ========== ADMIN ONLY ========== */}
            <Route path="/admin" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <Home />
              </RoleRoute>
            } />
            <Route path="/menu" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <MenuManagement />
              </RoleRoute>
            } />
            <Route path="/menu/:id" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <MenuDetail />
              </RoleRoute>
            } />
            <Route path="/users" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <UsersManagement />
              </RoleRoute>
            } />
            <Route path="/form-elements" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <FormElements />
              </RoleRoute>
            } />
            <Route path="/basic-tables" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <BasicTables />
              </RoleRoute>
            } />
            <Route path="/alerts" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <Alerts />
              </RoleRoute>
            } />
            <Route path="/avatars" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <Avatars />
              </RoleRoute>
            } />
            <Route path="/badge" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <Badges />
              </RoleRoute>
            } />
            <Route path="/buttons" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <Buttons />
              </RoleRoute>
            } />
            <Route path="/images" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <Images />
              </RoleRoute>
            } />
            <Route path="/videos" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <Videos />
              </RoleRoute>
            } />
            <Route path="/line-chart" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <LineChart />
              </RoleRoute>
            } />
            <Route path="/bar-chart" element={
              <RoleRoute allowedRoles={["ADMIN"]}>
                <BarChart />
              </RoleRoute>
            } />

            {/* ========== CASHIER ONLY ========== */}
            <Route path="/kasir" element={
              <RoleRoute allowedRoles={["CASHIER", "ADMIN"]}>
                <CashierDashboard />
              </RoleRoute>
            } />
            <Route path="/history" element={
              <RoleRoute allowedRoles={["CASHIER", "ADMIN"]}>
                <CashierOrderHistory />
              </RoleRoute>
            } />

            {/* ========== SHARED (both roles) ========== */}
            <Route path="/profile" element={
              <ProtectedRoute>
                <UserProfiles />
              </ProtectedRoute>
            } />
            <Route path="/calendar" element={
              <ProtectedRoute>
                <Calendar />
              </ProtectedRoute>
            } />
            <Route path="/blank" element={
              <ProtectedRoute>
                <Blank />
              </ProtectedRoute>
            } />
          </Route>

          {/* Auth Layout */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}

