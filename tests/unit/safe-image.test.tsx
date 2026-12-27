import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SafeImage } from "@/components/ui/safe-image";

describe("SafeImage broken image fallback", () => {
  it("renders accessible fallback with alt text when image fails to load", () => {
    render(
      <SafeImage
        src="/images/missing-file.png"
        alt="Solar installation photo in Lalbandi"
        width={800}
        height={600}
      />,
    );

    const img = screen.getByAltText("Solar installation photo in Lalbandi");
    fireEvent.error(img);

    const fallback = screen.getByRole("img", {
      name: "Solar installation photo in Lalbandi",
    });
    expect(fallback.getAttribute("data-image-fallback")).toBe("true");
    expect(fallback.textContent).toContain("Solar installation photo in Lalbandi");
  });
});
