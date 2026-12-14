import type { IncomingMessage, ServerResponse } from "node:http";
import { createPlanResponse } from "../src/lib/plan-endpoint";

type Request = IncomingMessage & { body?: unknown };

function sendJson(res: ServerResponse, status: number, body: object) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

export default function handler(req: Request, res: ServerResponse) {
  const result = createPlanResponse(req.method, req.body);
  if (result.status === 405) {
    res.setHeader("Allow", "POST");
  }
  return sendJson(res, result.status, result.body);
}
