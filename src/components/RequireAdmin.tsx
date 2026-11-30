import type { ReactNode } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "@/store";

/**
 * 後台頁面的權限守門：未登入導向登入頁，非 admin 導回使用者的場地頁。
 * 放在路由層，頁面本身的 hook（API 呼叫）在權限不符時完全不會執行。
 * 只管畫面；資料權限仍由後端 SecurityConfig 把關。
 */
const RequireAdmin = ({ children }: { children: ReactNode }) => {
  const { isLoggedIn, role } = useSelector((state: RootState) => state.auth);

  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (role !== "admin") return <Navigate to="/roomInfo" replace />;
  return <>{children}</>;
};

export default RequireAdmin;
