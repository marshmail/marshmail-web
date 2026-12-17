import { api } from "./client";
import { call } from "./errors";

/**
 * POST /devices/seen: the user is looking at their mail here, so the server tells their phone to
 * remove its notifications (and so the launcher badge). Always 204 when signed in.
 */
export const markDevicesSeen = (): Promise<unknown> => call(api.POST("/devices/seen"));
