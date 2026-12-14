import { render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./Card";

describe("Card", () => {
  describe("API", () => {
    it("renders with default props", () => {
      render(<Card data-testid="card">Content</Card>);
      const el = screen.getByTestId("card");
      expect(el).toBeInTheDocument();
      expect(el.tagName).toBe("DIV");
    });

    it("applies custom className", () => {
      render(
        <Card data-testid="card" className="custom">
          Content
        </Card>,
      );
      expect(screen.getByTestId("card")).toHaveClass("custom");
    });

    it("renders its child with the card surface when asChild", async () => {
      const onClick = vi.fn();
      render(
        <Card asChild interactive hierarchy="secondary">
          <button type="button" onClick={onClick}>
            Settings
          </button>
        </Card>,
      );
      const button = screen.getByRole("button", { name: "Settings" });
      expect(button.tagName).toBe("BUTTON");
      expect(button).toHaveClass("bg-surface-secondary", "rounded-md", "cursor-pointer", "p-4");
      expect(button).toHaveClass("focus-visible:shadow-focus-ring");
      expect(button.parentElement?.tagName).not.toBe("BUTTON");
      button.click();
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLDivElement>();
      render(<Card ref={ref}>Content</Card>);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("renders the primary hierarchy by default", () => {
      render(<Card data-testid="card">Content</Card>);
      const el = screen.getByTestId("card");
      expect(el).toHaveClass("bg-surface-primary");
      expect(el).toHaveClass("border-border-primary");
      expect(el).toHaveClass("rounded-lg");
      expect(el).not.toHaveClass("shadow-sm");
    });

    it("gives the primary hierarchy the graded edge and a soft shadow in the v2 light palette only", () => {
      render(<Card data-testid="card">Content</Card>);
      const el = screen.getByTestId("card");
      expect(el).toHaveClass("card-edge-v2");
      expect(el).toHaveClass("theme-v2:shadow-sm");
      expect(el).toHaveClass("theme-v2:dark:shadow-none");
    });

    it("renders the secondary hierarchy", () => {
      render(
        <Card data-testid="card" hierarchy="secondary">
          Content
        </Card>,
      );
      const el = screen.getByTestId("card");
      expect(el).toHaveClass("bg-surface-secondary");
      expect(el).toHaveClass("border-border-strong");
      expect(el).toHaveClass("rounded-md");
      expect(el).toHaveClass("shadow-sm");
    });

    it("applies the interactive hover treatment when interactive", () => {
      render(
        <Card data-testid="card" interactive>
          Content
        </Card>,
      );
      const el = screen.getByTestId("card");
      expect(el).toHaveClass("cursor-pointer");
      expect(el).toHaveClass("hover:after:opacity-5");
    });

    it("keeps the legacy variant styling when variant is set", () => {
      render(
        <Card data-testid="card" variant="outlined">
          Content
        </Card>,
      );
      const el = screen.getByTestId("card");
      expect(el).toHaveClass("border");
      expect(el).toHaveClass("shadow-sm");
      expect(el).toHaveClass("rounded-md");
    });

    it("renders elevated variant", () => {
      render(
        <Card data-testid="card" variant="elevated">
          Content
        </Card>,
      );
      const el = screen.getByTestId("card");
      expect(el).toHaveClass("border");
      expect(el).toHaveClass("shadow-md");
    });

    it("renders filled variant", () => {
      render(
        <Card data-testid="card" variant="filled">
          Content
        </Card>,
      );
      const el = screen.getByTestId("card");
      expect(el).toHaveClass("bg-surface-secondary");
      expect(el).not.toHaveClass("border");
    });

    it("renders ghost variant", () => {
      render(
        <Card data-testid="card" variant="ghost">
          Content
        </Card>,
      );
      const el = screen.getByTestId("card");
      expect(el).toHaveClass("bg-transparent");
      expect(el).not.toHaveClass("border");
    });

    it("is full width by default", () => {
      render(<Card data-testid="card">Content</Card>);
      expect(screen.getByTestId("card")).toHaveClass("w-full");
    });

    it("can disable full width", () => {
      render(
        <Card data-testid="card" fullWidth={false}>
          Content
        </Card>,
      );
      expect(screen.getByTestId("card")).not.toHaveClass("w-full");
    });

    it("removes padding when noPadding is true", () => {
      render(
        <Card data-testid="card" noPadding>
          Content
        </Card>,
      );
      expect(screen.getByTestId("card")).not.toHaveClass("p-4");
    });

    it("spreads additional HTML attributes", () => {
      render(
        <Card data-custom="value" data-testid="card">
          Content
        </Card>,
      );
      expect(screen.getByTestId("card")).toHaveAttribute("data-custom", "value");
    });
  });

  describe("panel hierarchy", () => {
    it("draws the modal surface with an inset stroke and 16px padding", () => {
      render(<Card hierarchy="panel" data-testid="card" />);
      const card = screen.getByTestId("card");
      expect(card).toHaveClass(
        "rounded-md",
        "bg-modal-background",
        "shadow-blur-menu",
        "backdrop-blur-xs",
        "before:ring-border-strong",
        "before:ring-inset",
        "p-4",
      );
      expect(card).not.toHaveClass("border");
    });

    it("has no accessibility violations", async () => {
      const { container } = render(
        <Card hierarchy="panel">
          <CardHeader>
            <CardTitle>Title</CardTitle>
          </CardHeader>
          <CardContent>Body</CardContent>
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });

  describe("CardHeader", () => {
    it("renders children", () => {
      render(<CardHeader>Header content</CardHeader>);
      expect(screen.getByText("Header content")).toBeInTheDocument();
    });

    it("renders action element", () => {
      render(<CardHeader action={<span data-testid="action">icon</span>}>Header</CardHeader>);
      expect(screen.getByTestId("action")).toBeInTheDocument();
    });

    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLDivElement>();
      render(<CardHeader ref={ref}>Header</CardHeader>);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("applies custom className", () => {
      render(
        <CardHeader data-testid="header" className="custom">
          Header
        </CardHeader>,
      );
      expect(screen.getByTestId("header")).toHaveClass("custom");
    });
  });

  describe("CardTitle", () => {
    it("renders as h3 element", () => {
      render(<CardTitle>Title</CardTitle>);
      const el = screen.getByText("Title");
      expect(el.tagName).toBe("H3");
    });

    it("applies the primary heading typography by default", () => {
      render(<CardTitle>Title</CardTitle>);
      expect(screen.getByText("Title")).toHaveClass("typography-header-heading-xs");
    });

    it("uses the smaller type scale within a secondary card", () => {
      render(
        <Card hierarchy="secondary">
          <CardHeader>
            <CardTitle>Title</CardTitle>
          </CardHeader>
        </Card>,
      );
      expect(screen.getByText("Title")).toHaveClass("typography-body-small-14px-regular");
    });

    it("uses the regular body type within a panel card", () => {
      render(
        <Card hierarchy="panel">
          <CardHeader>
            <CardTitle>Title</CardTitle>
          </CardHeader>
        </Card>,
      );
      expect(screen.getByText("Title")).toHaveClass("typography-body-default-16px-regular");
    });

    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLHeadingElement>();
      render(<CardTitle ref={ref}>Title</CardTitle>);
      expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
    });

    it("applies custom className", () => {
      render(<CardTitle className="custom">Title</CardTitle>);
      expect(screen.getByText("Title")).toHaveClass("custom");
    });
  });

  describe("CardDescription", () => {
    it("renders as p element", () => {
      render(<CardDescription>Description</CardDescription>);
      const el = screen.getByText("Description");
      expect(el.tagName).toBe("P");
    });

    it("applies typography classes", () => {
      render(<CardDescription>Description</CardDescription>);
      expect(screen.getByText("Description")).toHaveClass("typography-description-12px-regular");
    });

    it("applies secondary text color", () => {
      render(<CardDescription>Description</CardDescription>);
      expect(screen.getByText("Description")).toHaveClass("text-content-secondary");
    });

    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLParagraphElement>();
      render(<CardDescription ref={ref}>Description</CardDescription>);
      expect(ref.current).toBeInstanceOf(HTMLParagraphElement);
    });
  });

  describe("CardContent", () => {
    it("renders children", () => {
      render(<CardContent>Content body</CardContent>);
      expect(screen.getByText("Content body")).toBeInTheDocument();
    });

    it("applies vertical padding for the default type", () => {
      render(<CardContent data-testid="content">Content</CardContent>);
      expect(screen.getByTestId("content")).toHaveClass("py-6");
    });

    it("applies only top padding for the header-only type", () => {
      render(
        <Card type="header-only">
          <CardContent data-testid="content">Content</CardContent>
        </Card>,
      );
      expect(screen.getByTestId("content")).toHaveClass("pt-6");
      expect(screen.getByTestId("content")).not.toHaveClass("py-6");
    });

    it("removes built-in padding for the container type", () => {
      render(
        <Card type="container">
          <CardContent data-testid="content">Content</CardContent>
        </Card>,
      );
      const el = screen.getByTestId("content");
      expect(el).not.toHaveClass("py-6");
      expect(el).not.toHaveClass("pt-6");
    });

    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLDivElement>();
      render(<CardContent ref={ref}>Content</CardContent>);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("applies custom className", () => {
      render(
        <CardContent data-testid="content" className="custom">
          Content
        </CardContent>,
      );
      expect(screen.getByTestId("content")).toHaveClass("custom");
    });
  });

  describe("CardFooter", () => {
    it("renders children in a row", () => {
      render(
        <CardFooter data-testid="footer">
          <button type="button">Action 1</button>
          <button type="button">Action 2</button>
        </CardFooter>,
      );
      const footer = screen.getByTestId("footer");
      expect(footer).toHaveClass("flex");
      expect(footer).toHaveClass("items-center");
      expect(footer).toHaveClass("gap-2");
    });

    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLDivElement>();
      render(<CardFooter ref={ref}>Footer</CardFooter>);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("applies custom className", () => {
      render(
        <CardFooter data-testid="footer" className="custom">
          Footer
        </CardFooter>,
      );
      expect(screen.getByTestId("footer")).toHaveClass("custom");
    });
  });

  describe("composition", () => {
    it("renders a fully composed card", () => {
      render(
        <Card data-testid="card">
          <CardHeader action={<span data-testid="icon">icon</span>}>
            <CardTitle>Card title</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
          <CardContent>Body content</CardContent>
          <CardFooter>
            <button type="button">Action</button>
          </CardFooter>
        </Card>,
      );

      expect(screen.getByTestId("card")).toBeInTheDocument();
      expect(screen.getByText("Card title")).toBeInTheDocument();
      expect(screen.getByText("Card description")).toBeInTheDocument();
      expect(screen.getByText("Body content")).toBeInTheDocument();
      expect(screen.getByText("Action")).toBeInTheDocument();
      expect(screen.getByTestId("icon")).toBeInTheDocument();
    });

    it("renders card with only content", () => {
      render(
        <Card data-testid="card">
          <CardContent>Just content</CardContent>
        </Card>,
      );
      expect(screen.getByText("Just content")).toBeInTheDocument();
    });

    it("renders card with header only", () => {
      render(
        <Card data-testid="card">
          <CardHeader>
            <CardTitle>Only title</CardTitle>
          </CardHeader>
        </Card>,
      );
      expect(screen.getByText("Only title")).toBeInTheDocument();
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations with outlined variant", async () => {
      const { container } = render(
        <Card>
          <CardHeader>
            <CardTitle>Title</CardTitle>
            <CardDescription>Description</CardDescription>
          </CardHeader>
          <CardContent>Content</CardContent>
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations with elevated variant", async () => {
      const { container } = render(
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Title</CardTitle>
          </CardHeader>
          <CardContent>Content</CardContent>
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations with filled variant", async () => {
      const { container } = render(
        <Card variant="filled">
          <CardContent>Content</CardContent>
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations with ghost variant", async () => {
      const { container } = render(
        <Card variant="ghost">
          <CardContent>Content</CardContent>
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations with the secondary hierarchy", async () => {
      const { container } = render(
        <Card hierarchy="secondary" interactive>
          <CardHeader>
            <CardTitle>Title</CardTitle>
          </CardHeader>
          <CardContent>Content</CardContent>
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations with full composition", async () => {
      const { container } = render(
        <Card>
          <CardHeader action={<span>icon</span>}>
            <CardTitle>Title</CardTitle>
            <CardDescription>Description</CardDescription>
          </CardHeader>
          <CardContent>Content</CardContent>
          <CardFooter>
            <button type="button">Action</button>
          </CardFooter>
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
