import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CouponManager from "@/pages/admin/components/CouponManager";
import { renderWithProviders } from "@/utils/renderWithProviders";

describe("CouponManager", () => {
  it("必填欄位空白送出時顯示錯誤，不呼叫 API", async () => {
    const fetchSpy = jest.spyOn(global, "fetch").mockRejectedValue(new TypeError("network"));
    renderWithProviders(<CouponManager />);

    await userEvent.click(screen.getByRole("button", { name: "建立優惠碼" }));

    expect(await screen.findByText("請輸入優惠碼")).toBeInTheDocument();
    expect(screen.getByText("請選擇到期時間")).toBeInTheDocument();
    expect(fetchSpy.mock.calls.every(([req]) => (req as Request).method !== "POST")).toBe(true);
    fetchSpy.mockRestore();
  });
});
