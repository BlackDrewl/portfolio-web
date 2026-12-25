import { act, fireEvent, render, screen } from "@testing-library/react";
import { api } from "@/lib/api";
import { CoffeeForm } from "./CoffeeForm";
import { FridgeForm } from "./FridgeForm";
import { MailboxForm } from "./MailboxForm";

jest.mock("@/lib/api", () => ({ api: { sendMessage: jest.fn(), leaveNote: jest.fn(), orderCoffee: jest.fn() } }));
const mocked = jest.mocked(api);

const type = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const submit = async (name: string) => {
  // Lets the promise behind the button settle before anything is checked.
  await act(async () => void fireEvent.submit(screen.getByRole("button", { name }).closest("form")!));
};

beforeEach(() => jest.resetAllMocks());

describe("the mailbox", () => {
  const write = () => {
    type(/your name/i, "Ada");
    type(/your email/i, "ada@example.com");
    type(/your message/i, "Hello");
  };

  it("sends the letter, says so, and raises the flag", async () => {
    mocked.sendMessage.mockResolvedValue({});
    const onSent = jest.fn();
    render(<MailboxForm status="awake" onSent={onSent} />);
    write();
    await submit("Post it");
    expect(mocked.sendMessage).toHaveBeenCalledWith({ name: "Ada", email: "ada@example.com", body: "Hello", website: "" });
    expect(screen.getByRole("status").textContent).toContain("Your letter is in the mailbox");
    expect(onSent).toHaveBeenCalledTimes(1);
  });

  it("keeps the message and offers my email address when sending fails", async () => {
    mocked.sendMessage.mockRejectedValue(new Error("Too many tries."));
    const onSent = jest.fn();
    render(<MailboxForm status="awake" onSent={onSent} />);
    write();
    await submit("Post it");
    expect(screen.getByRole("alert").textContent).toContain("Too many tries.");
    expect(screen.getByRole("link").getAttribute("href")).toMatch(/^mailto:/);
    expect((screen.getByLabelText(/your message/i) as HTMLTextAreaElement).value).toBe("Hello");
    expect(onSent).not.toHaveBeenCalled();
  });

  it("explains the wait while the API is asleep, and sends only once", async () => {
    mocked.sendMessage.mockReturnValue(new Promise(() => {}));
    render(<MailboxForm status="waking" onSent={jest.fn()} />);
    write();
    await submit("Post it");
    await submit("Sending…");
    expect(screen.getByRole("status").textContent).toContain("waking up");
    expect(mocked.sendMessage).toHaveBeenCalledTimes(1);
  });

  it.each(["none", "gone"] as const)("falls back to email when the API is %s", (status) => {
    render(<MailboxForm status={status} onSent={jest.fn()} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("link").getAttribute("href")).toMatch(/^mailto:/);
  });
});

it("lists the fridge, and tells a new visitor their name goes up after I've seen it", async () => {
  mocked.leaveNote.mockResolvedValue({});
  render(<FridgeForm status="awake" notes={[{ id: "1", name: "Tolu", place: "Ibadan" }]} />);
  expect(screen.getByRole("listitem").textContent).toBe("Tolu · Ibadan");
  type(/your name/i, "Sam");
  await submit("Stick it on the fridge");
  expect(mocked.leaveNote).toHaveBeenCalledWith({ name: "Sam", place: "", website: "" });
  expect(screen.getByRole("status").textContent).toContain("once I've seen it");
});

describe("the coffee", () => {
  // Rejecting keeps jsdom from trying to open the checkout page.
  beforeEach(() => mocked.orderCoffee.mockRejectedValue(new Error("Not today.")));

  it("orders the chosen amount", async () => {
    render(<CoffeeForm status="awake" cups={[]} outcome={null} />);
    fireEvent.click(screen.getByLabelText(/2,500/));
    type(/your email/i, "ada@example.com");
    await submit("Go to checkout");
    expect(mocked.orderCoffee).toHaveBeenCalledWith({ amount: 2500, name: "", email: "ada@example.com" });
    expect(screen.getByRole("alert").textContent).toBe("Not today.");
  });

  it("orders an amount the visitor types", async () => {
    render(<CoffeeForm status="awake" cups={[]} outcome={null} />);
    fireEvent.click(screen.getByLabelText("Another amount"));
    type(/amount in naira/i, "750");
    type(/your email/i, "ada@example.com");
    await submit("Go to checkout");
    expect(mocked.orderCoffee).toHaveBeenCalledWith(expect.objectContaining({ amount: 750 }));
  });

  it("thanks a paid visitor without asking for more, and lets a cancelled one try again", () => {
    const { rerender } = render(<CoffeeForm status="awake" cups={[]} outcome="paid" />);
    expect(screen.getByRole("status").textContent).toContain("Your coffee arrived");
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<CoffeeForm status="awake" cups={[]} outcome="cancelled" />);
    expect(screen.getByRole("button", { name: "Go to checkout" })).toBeTruthy();
  });
});
