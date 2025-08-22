import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import {useSecurityContext} from "../hooks/useSecurityContext.ts";

interface ProtectedRouteProps {
    children: ReactNode;
    roles?: string[]; // roles that can access this route
}

export default function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
    const { isAuthenticated, loggedInUser } = useSecurityContext();

    if (roles && loggedInUser && !roles.some(role => loggedInUser.roles.includes(role))) {
        return <Navigate to="/forbidden" replace />;
    }

    return <>{children}</>;
}
