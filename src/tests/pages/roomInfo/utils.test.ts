import { getRoomImages } from "@/pages/roomInfo/utils";

describe("getRoomImages 場地輪播照片", () => {
  it("封面排第一，其後接其他照片", () => {
    expect(getRoomImages({ roomImg: "cover.jpg", extraImages: ["a.jpg", "b.jpg"] }))
      .toEqual(["cover.jpg", "a.jpg", "b.jpg"]);
  });

  it("濾掉空封面與重複網址", () => {
    expect(getRoomImages({ roomImg: "", extraImages: ["a.jpg", "a.jpg"] })).toEqual(["a.jpg"]);
  });

  it("完全沒有照片時回傳空陣列", () => {
    expect(getRoomImages({ roomImg: "", extraImages: [] })).toEqual([]);
  });
});
