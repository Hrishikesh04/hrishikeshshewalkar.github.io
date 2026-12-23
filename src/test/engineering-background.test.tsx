import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { EngineeringBackground } from "@/components/engineering-background";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function motionPreference(matches: boolean) {
  vi.spyOn(window, "matchMedia").mockReturnValue({
    matches,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  } as unknown as MediaQueryList);
}

describe("Engineering background", () => {
  it("keeps a still image and does not load video for reduced motion until requested", async () => {
    motionPreference(true);
    render(<EngineeringBackground videoUrl="/studio.mp4" posterUrl="/studio.webp" />);
    expect(screen.queryByTestId("engineering-background-video")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Play background video" }));
    expect(await screen.findByTestId("engineering-background-video")).toHaveAttribute(
      "src",
      "/studio.mp4",
    );
  });

  it("lets visitors pause the playing background", async () => {
    motionPreference(false);
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    render(<EngineeringBackground videoUrl="/studio.mp4" posterUrl="/studio.webp" />);
    const video = await screen.findByTestId("engineering-background-video");
    fireEvent.playing(video);
    fireEvent.click(screen.getByRole("button", { name: "Pause background video" }));
    expect(pause).toHaveBeenCalledOnce();
    fireEvent.pause(video);
    expect(screen.getByRole("button", { name: "Play background video" })).toBeVisible();
  });

  it("keeps the play control available when autoplay is blocked", async () => {
    motionPreference(false);
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("Autoplay blocked"));
    render(<EngineeringBackground videoUrl="/studio.mp4" posterUrl="/studio.webp" />);
    await screen.findByTestId("engineering-background-video");
    fireEvent.click(screen.getByRole("button", { name: "Play background video" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Play background video" })).toBeVisible(),
    );
  });

  it("removes failed video while retaining its still fallback", async () => {
    motionPreference(false);
    const { container } = render(
      <EngineeringBackground videoUrl="/studio.mp4" posterUrl="/studio.webp" />,
    );
    fireEvent.error(await screen.findByTestId("engineering-background-video"));
    await waitFor(() => expect(screen.queryByTestId("engineering-background-video")).toBeNull());
    expect(container.querySelector("img")).toHaveAttribute("src", "/studio.webp");
    expect(screen.queryByRole("button")).toBeNull();
  });
});
