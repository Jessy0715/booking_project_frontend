import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import RoomManager from "@/pages/admin/components/RoomManager";

const mockUpload = jest.fn();
const mockUpdate = jest.fn();
const mockRoom = {
  id: 3, title: "自然光棚", desc: "", roomImg: "cover.jpg", extraImages: ["a.jpg"],
  facilities: [], price: { morning: "100", afternoon: "200", night: "300" },
};

jest.mock("@/services/bookingApi.generated", () => {
  const idle = () => [jest.fn()];
  return {
    useSearchRoomsQuery: () => ({ data: { data: [mockRoom] }, isLoading: false, isError: false, refetch: jest.fn() }),
    useCreateRoomMutation: idle,
    useUpdateRoomMutation: () => [mockUpdate],
    useDeleteRoomMutation: idle,
    useDeleteRoomsMutation: idle,
    useUploadImageMutation: () => [mockUpload],
    useGenerateRoomDescriptionMutation: idle,
  };
});

// 這個表單的 DOM 很大，jsdom 裡用 getByRole 會慢到超時，所以改用文字與標籤查詢
const openEditDialog = () => {
  render(<RoomManager roomKeyword="" onKeywordChange={jest.fn()} />);
  fireEvent.click(screen.getByText("編輯"));
};

// 「其他照片」的檔案欄位是表單裡唯一可多選的
const chooseExtraPhoto = (file: File) =>
  fireEvent.change(document.querySelector('input[type="file"][multiple]') as HTMLInputElement, {
    target: { files: [file] },
  });

const imageFile = () => new File(["x"], "b.png", { type: "image/png" });

const savedExtraImages = async () => {
  fireEvent.click(screen.getByText("儲存"));
  await waitFor(() => expect(mockUpdate).toHaveBeenCalled());
  return mockUpdate.mock.calls[0][0].roomCreateRequest.extraImages;
};

describe("RoomManager 場地多張照片", () => {
  beforeEach(() => {
    mockUpload.mockReset();
    mockUpdate.mockReset();
    mockUpdate.mockReturnValue({ unwrap: () => Promise.resolve({ success: true }) });
  });

  it("上傳中不能儲存，完成後儲存會帶上所有照片", async () => {
    let finishUpload: (value: unknown) => void = () => {};
    mockUpload.mockReturnValue({ unwrap: () => new Promise((resolve) => { finishUpload = resolve; }) });
    openEditDialog();

    chooseExtraPhoto(imageFile());
    expect(await screen.findByText("照片上傳中…")).toBeDisabled();

    await waitFor(() => expect(mockUpload).toHaveBeenCalled());
    finishUpload({ success: true, data: { url: "b.png" } });
    expect(await screen.findByAltText("其他照片 2")).toHaveAttribute("src", "b.png");

    expect(await savedExtraImages()).toEqual(["a.jpg", "b.png"]);
  });

  it("刪除照片要先確認，全部刪掉後送出空陣列", async () => {
    openEditDialog();

    fireEvent.click(screen.getByLabelText("刪除其他照片 1"));
    const confirmDialog = screen.getByText("刪除這張照片？").closest('[role="dialog"]') as HTMLElement;
    fireEvent.click(within(confirmDialog).getByText("刪除"));

    expect(screen.queryByAltText("其他照片 1")).not.toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText("刪除這張照片？")).not.toBeInTheDocument());
    expect(await savedExtraImages()).toEqual([]);
  });

  it("超過 5MB 的照片不上傳並顯示原因", async () => {
    openEditDialog();
    const bigFile = imageFile();
    Object.defineProperty(bigFile, "size", { value: 6 * 1024 * 1024 });

    chooseExtraPhoto(bigFile);

    expect(await screen.findByText("b.png：圖片不可超過 5MB")).toBeInTheDocument();
    expect(mockUpload).not.toHaveBeenCalled();
  });

  it("上傳失敗時顯示後端訊息，且可以繼續儲存", async () => {
    mockUpload.mockReturnValue({ unwrap: () => Promise.reject({ data: { message: "圖片格式不支援" } }) });
    openEditDialog();

    chooseExtraPhoto(imageFile());

    expect(await screen.findByText("圖片格式不支援")).toBeInTheDocument();
    expect(screen.getByText("儲存")).toBeEnabled();
  });
});
