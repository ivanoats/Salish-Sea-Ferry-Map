import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DeferredFerryMap } from "./deferred-ferry-map";

vi.mock("./ferry-map", () => ({
  FerryMap: ({ basemapId }: { basemapId: string }) => <div data-testid="ferry-map" data-basemap={basemapId} />,
}));

let notify: (isIntersecting: boolean) => void = () => undefined;
const disconnect = vi.fn();

beforeEach(() => {
  disconnect.mockClear();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: readonly { isIntersecting: boolean }[]) => void) {
        notify = (isIntersecting) => callback([{ isIntersecting }]);
      }
      observe = vi.fn();
      disconnect = disconnect;
    }
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const props = {
  visibleOperatorIds: new Set<never>(),
  showInactiveRoutes: false,
  showMosquitoFleet: false,
  vessels: [],
} as const;

describe("DeferredFerryMap", () => {
  it("shows a labelled placeholder while the map is off screen", () => {
    render(<DeferredFerryMap basemapId="positron" {...props} />);
    act(() => notify(false));

    expect(screen.getByRole("region", { name: "Salish Sea ferry route map" })).toHaveTextContent("Loading map");
    expect(screen.queryByTestId("ferry-map")).not.toBeInTheDocument();
    expect(disconnect).not.toHaveBeenCalled();
  });

  it("loads the map with the latest settings once it nears the screen", async () => {
    const { rerender } = render(<DeferredFerryMap basemapId="positron" {...props} />);
    rerender(<DeferredFerryMap basemapId="dark" {...props} />);
    act(() => notify(true));

    expect(await screen.findByTestId("ferry-map")).toHaveAttribute("data-basemap", "dark");
    expect(disconnect).toHaveBeenCalled();
  });
});
