import { Navigate } from "react-router";
import { useAuth } from "../../context/AuthContext";

interface RoleRouteProps {
    children: React.ReactNode;
    allowedRoles: string[];
    /** Where to redirect if the user's role is not allowed */
    redirectTo?: string;
}

/**
 * RoleRoute — blocks users whose role is NOT in the allowedRoles list.
 * 
 * Usage:
 *   <RoleRoute allowedRoles={["ADMIN"]}>
 *     <AdminPage />
 *   </RoleRoute>
 *
 *   <RoleRoute allowedRoles={["CASHIER"]} redirectTo="/admin">
 *     <CashierPage />
 *   </RoleRoute>
 */
const RoleRoute = ({ children, allowedRoles, redirectTo }: RoleRouteProps) => {
    const { role, isAuthenticated } = useAuth();

    // If not authenticated, redirect to sign in
    if (!isAuthenticated) {
        console.log(`isAuthenticated: ${isAuthenticated}`);
        return <Navigate to="/signin" replace />;
    }

    // If authenticated but role is not allowed
    if (!role || !allowedRoles.includes(role)) {
        // Redirect to the appropriate dashboard based on their actual role
        const fallback = redirectTo || (role === "CASHIER" ? "/kasir" : "/admin");
        return <Navigate to={fallback} replace />;
    }

    return <>{children}</>;
};

export default RoleRoute;
