import { screen, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { createMockMail } from "../../test/mockMail";
import { renderApp } from "../../test/renderApp";

/** POST /devices/seen when the signed-in app opens and when its tab becomes visible again. */

const server = setupServer();
beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

function setVisibility(state: "visible" | "hidden") {
  Object.defineProperty(document, "visibilityState", { value: state, configurable: true });
  document.dispatchEvent(new Event("visibilitychange"));
}

afterEach(() => setVisibility("visible"));

describe("marking the mail as seen", () => {
  it("tells the server on open and on every return to the tab, not when it is hidden", async () => {
    const mail = createMockMail();
    server.use(...mail.handlers);
    renderApp("/u/0/inbox");
    await screen.findByRole("grid");
    await waitFor(() => expect(mail.state.calls.seen).toHaveLength(1));

    setVisibility("hidden");
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(mail.state.calls.seen).toHaveLength(1);

    setVisibility("visible");
    await waitFor(() => expect(mail.state.calls.seen).toHaveLength(2));
  });

  it("shows nothing when the server fails or limits the call", async () => {
    const mail = createMockMail();
    server.use(
      http.post("*/api/v1/devices/seen", () =>
        HttpResponse.json({ status: 429, code: "rate_limited" }, { status: 429 }),
      ),
      ...mail.handlers,
    );
    renderApp("/u/0/inbox");
    await screen.findByRole("grid");
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });
});
