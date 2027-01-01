/**
 * generate_lead must mean "an enquiry email was accepted". The send-email
 * route answers a dropped bot submission with a success-shaped 200 that has
 * no email id, so the forms must not count that as a lead.
 */
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ContactSection from "@/app/components/Contact";
import ContactPage from "@/app/(site)/(dark-nav)/contact/page";

jest.mock("next/navigation", () => ({ usePathname: () => "/contact" }));

const DELIVERED = { success: true, data: { id: "email-id-123" } };
const DROPPED = { success: true };

const leads = () =>
  ((window as unknown as { dataLayer?: { event?: string }[] }).dataLayer ?? [])
    .filter((e) => e.event === "generate_lead");

function mockApi(body: unknown) {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => body,
  }) as unknown as typeof fetch;
}

function type(label: RegExp, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

async function submitSection() {
  render(<ContactSection />);
  type(/your name/i, "Jane Smith");
  type(/email address/i, "jane@example.com");
  type(/your project/i, "Invoices take a day a week.");
  fireEvent.click(screen.getByRole("button", { name: /send message/i }));
  await waitFor(() => screen.getByText(/message received/i));
}

async function submitPage() {
  render(<ContactPage />);
  type(/^name/i, "Jane Smith");
  type(/^email/i, "jane@example.com");
  type(/^company/i, "Example Co");
  type(/your project/i, "Invoices take a day a week.");
  fireEvent.click(screen.getByRole("button", { name: /start the conversation/i }));
  await waitFor(() => screen.getByText(/got it/i));
}

describe.each([
  ["embedded contact form", submitSection],
  ["/contact page form", submitPage],
])("%s", (_name, submit) => {
  beforeEach(() => {
    (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
  });

  it("counts one lead when the email was accepted", async () => {
    mockApi(DELIVERED);
    await submit();
    expect(leads()).toHaveLength(1);
  });

  it("counts no lead when the submission was dropped, and still shows success", async () => {
    mockApi(DROPPED);
    await submit();
    expect(leads()).toHaveLength(0);
  });
});
