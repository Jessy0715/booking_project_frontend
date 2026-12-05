import { readCalendarResponse } from "@/services/bookingCalendar";

const fakeResponse = (parts: Partial<Response>) => parts as Response;

describe("readCalendarResponse", () => {
  it("成功時回傳檔案文字", async () => {
    const response = fakeResponse({ ok: true, text: () => Promise.resolve("BEGIN:VCALENDAR") });
    await expect(readCalendarResponse(response)).resolves.toBe("BEGIN:VCALENDAR");
  });

  it("失敗時回傳 JSON 錯誤內容", async () => {
    const body = { success: false, message: "預約不存在" };
    const response = fakeResponse({ ok: false, json: () => Promise.resolve(body) });
    await expect(readCalendarResponse(response)).resolves.toEqual(body);
  });

  it("失敗且不是 JSON 時回傳 null", async () => {
    const response = fakeResponse({ ok: false, json: () => Promise.reject(new SyntaxError()) });
    await expect(readCalendarResponse(response)).resolves.toBeNull();
  });
});
