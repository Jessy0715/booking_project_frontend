import { renderHook } from "@testing-library/react";
import { useSlotStream } from "@/pages/roomReserve/useSlotStream";

type Listener = (e: { data: string }) => void;

class FakeEventSource {
  static instances: FakeEventSource[] = [];
  url: string;
  closed = false;
  listeners: Record<string, Listener[]> = {};
  constructor(url: string) {
    this.url = url;
    FakeEventSource.instances.push(this);
  }
  addEventListener(type: string, fn: Listener) {
    (this.listeners[type] ??= []).push(fn);
  }
  removeEventListener(type: string, fn: Listener) {
    this.listeners[type] = (this.listeners[type] ?? []).filter((l) => l !== fn);
  }
  close() {
    this.closed = true;
  }
  emit(type: string, data: string) {
    (this.listeners[type] ?? []).forEach((l) => l({ data }));
  }
}

describe("useSlotStream", () => {
  beforeEach(() => {
    FakeEventSource.instances = [];
    (globalThis as unknown as { EventSource: unknown }).EventSource = FakeEventSource;
  });

  it("沒有場地或日期時不建立連線", () => {
    renderHook(() => useSlotStream(null, "2026-09-15", jest.fn()));
    renderHook(() => useSlotStream(1, null, jest.fn()));
    expect(FakeEventSource.instances).toHaveLength(0);
  });

  it("只對相同日期的事件呼叫 callback", () => {
    const onChange = jest.fn();
    renderHook(() => useSlotStream(1, "2026-09-15", onChange));
    const source = FakeEventSource.instances[0];
    expect(source.url).toContain("/api/rooms/1/slots/stream");

    source.emit("slot-changed", JSON.stringify({ roomId: 1, date: "2026-09-16", timeSlot: "morning", status: "booked" }));
    expect(onChange).not.toHaveBeenCalled();

    const payload = { roomId: 1, date: "2026-09-15", timeSlot: "morning", status: "booked" };
    source.emit("slot-changed", JSON.stringify(payload));
    expect(onChange).toHaveBeenCalledWith(payload);
  });

  it("忽略格式錯誤的事件", () => {
    const onChange = jest.fn();
    renderHook(() => useSlotStream(1, "2026-09-15", onChange));
    FakeEventSource.instances[0].emit("slot-changed", "not-json");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("換場地與卸載時關閉舊連線", () => {
    const { rerender, unmount } = renderHook(({ id }) => useSlotStream(id, "2026-09-15", jest.fn()), {
      initialProps: { id: 1 },
    });
    rerender({ id: 2 });
    expect(FakeEventSource.instances[0].closed).toBe(true);
    expect(FakeEventSource.instances[1].url).toContain("/api/rooms/2/");
    unmount();
    expect(FakeEventSource.instances[1].closed).toBe(true);
  });
});
