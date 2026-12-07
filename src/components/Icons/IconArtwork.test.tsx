import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IconArtworkProvider, useIconArtwork } from "./IconArtwork";

function ArtworkProbe() {
  return <span data-testid="artwork">{useIconArtwork()}</span>;
}

describe("useIconArtwork", () => {
  it("returns previous without a provider", () => {
    render(<ArtworkProbe />);
    expect(screen.getByTestId("artwork")).toHaveTextContent("previous");
  });

  it("returns the artwork the provider selects", () => {
    render(
      <IconArtworkProvider artwork="latest">
        <ArtworkProbe />
      </IconArtworkProvider>,
    );
    expect(screen.getByTestId("artwork")).toHaveTextContent("latest");
  });

  it("lets the nearest provider win", () => {
    render(
      <IconArtworkProvider artwork="latest">
        <IconArtworkProvider artwork="previous">
          <ArtworkProbe />
        </IconArtworkProvider>
      </IconArtworkProvider>,
    );
    expect(screen.getByTestId("artwork")).toHaveTextContent("previous");
  });
});
