import type { ReactNode } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "@/store";

/** 需登入頁面的守門：未登入導向登入頁。資料權限仍由後端把關。 */
const RequireLogin = ({ children }: { children: ReactNode }) => {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);

  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export default RequireLogin;
