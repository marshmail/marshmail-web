import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, expect, it } from "vitest";
import { version } from "../../package.json";
import { api, clientId } from "./client";
import { setCsrfToken } from "./csrf";

const seen: Request[] = [];
const server = setupServer(
  http.all("*/api/v1/meta", ({ request }) => {
    seen.push(request.clone());
    return HttpResponse.json({});
  }),
);

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => {
  seen.length = 0;
  setCsrfToken(null);
});
afterAll(() => server.close());

it("sends X-Marshmail-Client on every request and no CSRF header for GET", async () => {
  setCsrfToken("tok");
  await api.GET("/meta");
  expect(clientId.startsWith(`marshmail-web/${version}#`)).toBe(true);
  expect(seen[0]?.headers.get("x-marshmail-client")).toBe(clientId);
  expect(seen[0]?.headers.has("x-marshmail-csrf")).toBe(false);
});

it("adds X-Marshmail-CSRF to mutating requests when a token is set", async () => {
  setCsrfToken("tok");
  // /meta has no mutating operation in the schema, so bypass typing with a raw fetch.
  await api.request("POST" as never, "/meta" as never);
  expect(seen[0]?.headers.get("x-marshmail-csrf")).toBe("tok");
});
