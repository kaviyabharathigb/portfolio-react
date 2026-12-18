import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Contact from "./Contact";
import { profile, projects, studies } from "./data";

afterEach(() => vi.unstubAllGlobals());

it("has unique projects with complete case studies", () => {
  expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  for (const p of projects) {
    expect(studies[p.id]?.challenge).toBeTruthy();
    expect(studies[p.id]?.solution).toBeTruthy();
    expect(p.tech.length).toBeGreaterThan(0);
  }
});

it("validates, preserves the draft after a failed request and clears it on acceptance", async () => {
  const send = vi
    .fn()
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({ ok: true });
  vi.stubGlobal("fetch", send);
  render(<Contact />);
  const name = screen.getByLabelText("Your name");
  const email = screen.getByLabelText("Email address");
  const message = screen.getByLabelText(/Message/);
  const submit = screen.getByRole("button", { name: /Send message/ });
  fireEvent.click(submit);
  expect(send).not.toHaveBeenCalled();
  fireEvent.change(name, { target: { value: "Test" } });
  fireEvent.change(email, { target: { value: "test@example.com" } });
  fireEvent.change(message, { target: { value: "short" } });
  fireEvent.click(submit);
  expect(send).not.toHaveBeenCalled();
  fireEvent.change(message, { target: { value: "A test message" } });
  fireEvent.click(submit);
  await waitFor(() =>
    expect(send).toHaveBeenCalledWith(
      profile.form,
      expect.objectContaining({ method: "POST" }),
    ),
  );
  expect(message).toHaveValue("A test message");
  await waitFor(() => expect(submit).toBeEnabled());
  fireEvent.click(submit);
  await waitFor(() => expect(message).toHaveValue(""));
  expect(screen.getByRole("status")).toHaveTextContent(/accepted/);
});
