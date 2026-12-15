import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import {
  applySheetSync,
  getAcademyStorageMode,
} from "@/lib/db/academy-db";
import {
  DEFAULT_GOOGLE_SHEET_ID,
  fetchSheetSyncPayload,
  type SheetSyncPayload,
} from "@/lib/services/google-sheets-sync";

async function isAuthorized(req: NextRequest): Promise<boolean> {
  const configuredSecret =
    process.env.SHEETS_SYNC_SECRET || process.env.CRON_SECRET;
  const headerSecret = req.headers.get("x-sync-secret");
  const querySecret = req.nextUrl.searchParams.get("secret");

  if (
    configuredSecret &&
    (headerSecret === configuredSecret || querySecret === configuredSecret)
  ) {
    return true;
  }

  const session = await getAdminSession();
  return Boolean(session);
}

function revalidateAcademyPages(): void {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/courses");
  revalidatePath("/courses/[slug]", "page");
  revalidatePath("/resources");
  revalidatePath("/resources/[slug]", "page");
  revalidatePath("/student-success");
}

export async function POST(req: NextRequest) {
  if (!(await isAuthorized(req))) {
    return NextResponse.json(
      {
        error:
          "Unauthorized. Provide a valid x-sync-secret header matching SHEETS_SYNC_SECRET (or sign in as admin).",
      },
      { status: 401 }
    );
  }

  let body: (SheetSyncPayload & { mode?: string; sheetId?: string }) | null =
    null;
  try {
    body = (await req.json()) as SheetSyncPayload & {
      mode?: string;
      sheetId?: string;
    };
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  let payload: SheetSyncPayload | null = body;

  if (body?.mode === "pull") {
    const sheetId =
      body.sheetId || process.env.GOOGLE_SHEET_ID || DEFAULT_GOOGLE_SHEET_ID;
    payload = await fetchSheetSyncPayload(sheetId, 8000);
    if (!payload) {
      return NextResponse.json(
        {
          error:
            "Unable to pull from Google Sheet. Ensure the sheet is shared as 'Anyone with the link can view', or push directly via Google Apps Script.",
        },
        { status: 502 }
      );
    }
  }

  const result = await applySheetSync(payload ?? {});
  revalidateAcademyPages();

  return NextResponse.json({
    ok: true,
    storageMode: getAcademyStorageMode(),
    ...result,
  });
}

export async function GET(req: NextRequest) {
  if (!(await isAuthorized(req))) {
    return NextResponse.json(
      {
        error:
          "Unauthorized. Provide x-sync-secret header or ?secret= matching SHEETS_SYNC_SECRET.",
      },
      { status: 401 }
    );
  }

  const sheetId =
    req.nextUrl.searchParams.get("sheetId") ||
    process.env.GOOGLE_SHEET_ID ||
    DEFAULT_GOOGLE_SHEET_ID;

  const payload = await fetchSheetSyncPayload(sheetId, 8000);
  if (!payload) {
    return NextResponse.json(
      {
        error:
          "Unable to read Google Sheet directly. Make sure link sharing is 'Anyone with the link can view' or use Apps Script POST.",
      },
      { status: 502 }
    );
  }

  const result = await applySheetSync(payload);
  revalidateAcademyPages();

  return NextResponse.json({
    ok: true,
    storageMode: getAcademyStorageMode(),
    sheetId,
    ...result,
  });
}
