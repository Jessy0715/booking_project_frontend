import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import RoomGallery from "@/pages/roomInfo/components/RoomGallery";

const renderGallery = (images: string[]) =>
  render(<RoomGallery images={images} title="棚 A" width={200} height={148} />);

describe("RoomGallery 場地相簿", () => {
  it("沒有照片時顯示「尚無照片」", () => {
    renderGallery([]);
    expect(screen.getByText("尚無照片")).toBeInTheDocument();
  });

  it("點照片開啟燈箱，按關閉後收起", async () => {
    renderGallery(["a.jpg"]);

    fireEvent.click(screen.getByRole("button", { name: "放大檢視 棚 A 照片 1" }));

    const dialog = screen.getByRole("dialog", { name: "棚 A 相簿" });
    expect(dialog).toBeInTheDocument();
    // 只有一張圖時不顯示切換按鈕
    expect(screen.queryByRole("button", { name: "下一張" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "關閉" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("多張照片時可用按鈕與方向鍵切換，頭尾循環", () => {
    renderGallery(["a.jpg", "b.jpg", "c.jpg"]);

    fireEvent.click(screen.getByRole("button", { name: "放大檢視 棚 A 照片 2" }));
    expect(screen.getByText("2 / 3")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "下一張" }));
    expect(screen.getByText("3 / 3")).toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
    expect(screen.getByText("1 / 3")).toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowLeft" });
    expect(screen.getByText("3 / 3")).toBeInTheDocument();
  });

  it("多張照片時顯示切換圓點", () => {
    renderGallery(["a.jpg", "b.jpg"]);
    fireEvent.click(screen.getByRole("button", { name: "第 2 張" }));
    expect(screen.getByRole("button", { name: "第 2 張" })).toHaveAttribute("aria-current", "true");
  });
});
