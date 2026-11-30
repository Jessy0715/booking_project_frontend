import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { renderWithProviders } from "@/utils/renderWithProviders";
import RequireAdmin from "@/components/RequireAdmin";

const mockAuth: { isLoggedIn: boolean; role: string | null } = { isLoggedIn: true, role: "admin" };

jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useSelector: (selector: (state: unknown) => unknown) => selector({ auth: mockAuth }),
}));

// CRA 的 jest 設定會在每個測試前 reset mock，所以用一般元件加計數，不用 jest.fn 當元件
let renderCount = 0;
const AdminPage = () => {
  renderCount += 1;
  return <p>後台內容</p>;
};

const renderAt = (route: string) =>
  renderWithProviders(
    <Routes>
      {["/admin", "/adminCalendar", "/adminDashboard"].map((path) => (
        <Route key={path} path={path} element={<RequireAdmin><AdminPage /></RequireAdmin>} />
      ))}
      <Route path="/login" element={<p>登入頁</p>} />
      <Route path="/roomInfo" element={<p>場地頁</p>} />
    </Routes>,
    { route },
  );

beforeEach(() => {
  Object.assign(mockAuth, { isLoggedIn: true, role: "admin" });
  renderCount = 0;
});

describe.each(["/admin", "/adminCalendar", "/adminDashboard"])("RequireAdmin：%s", (route) => {
  it("admin 可以進入", () => {
    renderAt(route);
    expect(screen.getByText("後台內容")).toBeInTheDocument();
  });

  it("一般使用者導回場地頁，後台頁面不會 render", () => {
    mockAuth.role = "user";
    renderAt(route);

    expect(screen.getByText("場地頁")).toBeInTheDocument();
    expect(renderCount).toBe(0);
  });

  it("未登入導向登入頁，後台頁面不會 render", () => {
    Object.assign(mockAuth, { isLoggedIn: false, role: null });
    renderAt(route);

    expect(screen.getByText("登入頁")).toBeInTheDocument();
    expect(renderCount).toBe(0);
  });
});
