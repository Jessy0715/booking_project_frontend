import dayjs from "dayjs";
import { isReviewable } from "@/utils/review";

const today = dayjs("2026-12-09 15:00");

describe("isReviewable", () => {
  it("已核准且日期早於今天可以評價", () => {
    expect(isReviewable({ status: "approved", date: "2026-12-08" }, today)).toBe(true);
  });

  it("今天與未來的預約不能評價", () => {
    expect(isReviewable({ status: "approved", date: "2026-12-09" }, today)).toBe(false);
    expect(isReviewable({ status: "approved", date: "2026-12-20" }, today)).toBe(false);
  });

  it("未核准的預約不能評價", () => {
    expect(isReviewable({ status: "pending", date: "2026-12-01" }, today)).toBe(false);
    expect(isReviewable({ status: "rejected", date: "2026-12-01" }, today)).toBe(false);
  });
});
