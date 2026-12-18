import { endSession } from "@/server/auth";
import { handle, ok } from "@/server/http";

export const POST = handle(async () => { await endSession("admin"); return ok({ admin: false }); });
