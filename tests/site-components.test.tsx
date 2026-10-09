// @vitest-environment jsdom

import { createElement, type AnchorHTMLAttributes, type ImgHTMLAttributes } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/site/site-header";
import { VCardWorkspace } from "@/components/vcard/vcard-workspace";
import { BarcodeWorkspace } from "@/components/barcode/barcode-workspace";
import { ArtworkIcon } from "@/components/ui/artwork-icon";

// Framework boundaries retain native link events and image accessibility;
// the components' React state and the real static artwork map stay intact.
vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) =>
    createElement("a", { ...props, href }, children),
}));
vi.mock("next/image", () => ({
  default: ({ src, alt, width, height, className }: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string | { src: string } }) =>
    createElement("img", { src: typeof src === "string" ? src : src.src, alt, width, height, className }),
}));
describe("SiteHeader mobile navigation", () => {
  it("opens and closes with a real keyboard-activated toggle", async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);
    const toggle = screen.getByRole("button", { name: "Open navigation" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAttribute("aria-controls", "mobile-navigation");
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
    toggle.focus();
    await user.keyboard("{Enter}");
    expect(toggle).toHaveAccessibleName("Close navigation");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toHaveAttribute("id", "mobile-navigation");
    await user.keyboard(" ");
    expect(toggle).toHaveAccessibleName("Open navigation");
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
  });

  it.each([
    ["Home", "/"],
    ["Bulk QR generator", "/bulk-qr-code-generator"],
    ["From Excel & CSV", "/bulk-qr-code-generator-from-excel"],
    ["Guides", "/guides"],
    ["Start generating", "/bulk-qr-code-generator"],
  ])("%s points to its route and closes the mobile menu", async (name, href) => {
    const user = userEvent.setup();
    const { container } = render(<SiteHeader />);
    // Prevent jsdom navigation while preserving the component's click handler.
    container.addEventListener("click", event => event.preventDefault());
    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    const link = within(screen.getByRole("navigation", { name: "Mobile navigation" })).getByRole("link", { name });
    expect(link).toHaveAttribute("href", href);
    await user.click(link);
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
  });

  it("closes an open menu when the brand link is activated", async () => {
    const user = userEvent.setup();
    const { container } = render(<SiteHeader />);
    container.addEventListener("click", event => event.preventDefault());
    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    await user.click(screen.getByRole("link", { name: "QR Stud" }));
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
  });
});

describe("vCard editing", () => {
  it("updates the visible vCard and the row passed to QR generation from real field events", async () => {
    const user = userEvent.setup();
    const { container } = render(<VCardWorkspace />);
    expect(screen.getByText("Enter contact details to preview the vCard data.")).toBeInTheDocument();
    for (const [label, value] of [
      ["First name", "Grace"], ["Last name", "Hopper"], ["Organization", "Navy"],
      ["Phone", "+1 555 0100"], ["Email", "grace@example.com"], ["Website", "https://example.com/grace"],
    ]) {
      await user.clear(screen.getByLabelText(label));
      await user.type(screen.getByLabelText(label), value);
    }
    const expected = "BEGIN:VCARD\r\nVERSION:3.0\r\nN:Hopper;Grace;;;\r\nFN:Grace Hopper\r\nORG:Navy\r\nTEL;TYPE=CELL:+1 555 0100\r\nEMAIL:grace@example.com\r\nURL:https://example.com/grace\r\nEND:VCARD\r\n";
    expect(container.querySelector("pre")?.textContent).toBe(expected);
    expect(screen.getByText("Grace-Hopper.png")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Generate QR code" })).toBeEnabled();
  });

  it("keeps the QR workflow empty until contact details are entered", async () => {
    render(<VCardWorkspace />);
    expect(screen.getByText("Enter contact details to preview the vCard data.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Generate QR code" })).toBeDisabled();
  });
});

describe("planned barcode interface", () => {
  it("labels output as planned, keeps encoders disabled, and offers the working QR route", async () => {
    const user = userEvent.setup();
    render(<BarcodeWorkspace />);
    const region = screen.getByRole("region", { name: "Barcode concept workspace" });
    expect(within(region).getByRole("heading", { name: "Barcode output is planned next." })).toBeInTheDocument();
    expect(within(region).getByText(/Barcode encoders, label sheets, and barcode downloads are not enabled/)).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Format" })).toBeDisabled();
    expect(screen.getByRole("option", { name: "Code 128 · planned" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "EAN-13 · planned" })).toBeInTheDocument();
    expect(screen.getByLabelText("Barcode preview unavailable")).toBeInTheDocument();
    expect(screen.getByLabelText("Barcode value")).toHaveValue("");
    await user.type(screen.getByLabelText("Barcode value"), "ASSET-777");
    expect(within(region).getByText("Value entered: ASSET-777")).toBeInTheDocument();
    expect(within(region).queryByRole("button", { name: /download|generate/i })).not.toBeInTheDocument();
    expect(within(region).getByRole("link")).toHaveAttribute("href", "/bulk-qr-code-generator");
  });
});

describe("ArtworkIcon accessibility and reserved space", () => {
  it("is decorative by default with fixed default dimensions and a real asset URL", () => {
    const { container } = render(<ArtworkIcon name="upload" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    const image = container.querySelector("img")!;
    expect(image).toHaveAttribute("alt", "");
    expect(image).toHaveAttribute("width", "80");
    expect(image).toHaveAttribute("height", "80");
    expect(image.getAttribute("src")).toMatch(/Spreadsheet_upload_icon_design.*\.jpg/);
    expect(image.parentElement).toHaveStyle({ width: "80px", height: "80px" });
  });

  it("exposes meaningful alt text only when supplied and reserves the requested size", () => {
    render(<ArtworkIcon name="vcard" alt="Contact card illustration" size={128} />);
    const image = screen.getByRole("img", { name: "Contact card illustration" });
    expect(image).toHaveAttribute("width", "128");
    expect(image).toHaveAttribute("height", "128");
    expect(image.parentElement).toHaveStyle({ width: "128px", height: "128px" });
    expect(image.getAttribute("src")).toMatch(/vCard_QR_code_icon.*\.jpg/);
  });
});
