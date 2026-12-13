import { NextResponse } from "next/server";
import {
  BlobAccessError,
  BlobError,
  get,
  list,
  put,
} from "@vercel/blob";
import type { BlessingEntry } from "@/data/anniversary";

export const dynamic = "force-dynamic";

const BLOB_PREFIX = "blessings/";
const MAX_AUTHOR_LENGTH = 80;
const MAX_MESSAGE_LENGTH = 500;

interface StoredBlessing extends BlessingEntry {
  createdAt: string;
}

function isBlobConfigured(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL_OIDC_TOKEN
  );
}

async function putWithAutoAccess(pathname: string, body: string) {
  const baseOptions = {
    addRandomSuffix: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  };

  try {
    return await put(pathname, body, { ...baseOptions, access: "public" });
  } catch (err) {
    const isPrivateStoreMismatch =
      err instanceof BlobAccessError ||
      (err instanceof BlobError && /private|access/i.test(err.message));

    if (!isPrivateStoreMismatch) {
      throw err;
    }

    return await put(pathname, body, { ...baseOptions, access: "private" });
  }
}

export async function GET() {
  if (!isBlobConfigured()) {
    return NextResponse.json(
      { configured: false, wishes: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const { blobs } = await list({ prefix: BLOB_PREFIX, limit: 100 });
    const sorted = [...blobs].sort(
      (a, b) =>
        new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );

    const results = await Promise.allSettled(
      sorted.map(async (blob) => {
        const access = blob.url.includes(".private.blob.")
          ? "private"
          : "public";
        const result = await get(blob.url, { access, useCache: false });
        if (!result || result.statusCode !== 200 || !result.stream) {
          return null;
        }
        const data = (await new Response(
          result.stream
        ).json()) as Partial<StoredBlessing>;
        if (!data.author || !data.message) return null;
        return {
          id: data.id ?? blob.pathname,
          author: data.author,
          message: data.message,
          isUserAdded: true,
        } satisfies BlessingEntry;
      })
    );

    const wishes: BlessingEntry[] = [];
    for (const item of results) {
      if (item.status === "fulfilled" && item.value) {
        wishes.push(item.value);
      }
    }

    return NextResponse.json(
      { configured: true, wishes },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Failed to load blessings from Vercel Blob:", err);
    return NextResponse.json(
      { error: "Unable to load blessings right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let body: { author?: unknown; message?: unknown };
  try {
    body = (await request.json()) as { author?: unknown; message?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const author =
    typeof body.author === "string"
      ? body.author.trim().slice(0, MAX_AUTHOR_LENGTH)
      : "";
  const message =
    typeof body.message === "string"
      ? body.message.trim().slice(0, MAX_MESSAGE_LENGTH)
      : "";

  if (!author || !message) {
    return NextResponse.json(
      { error: "Please enter both your name and your blessing." },
      { status: 400 }
    );
  }

  const wish: StoredBlessing = {
    id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    author,
    message,
    createdAt: new Date().toISOString(),
    isUserAdded: true,
  };

  if (!isBlobConfigured()) {
    return NextResponse.json({ configured: false, wish }, { status: 201 });
  }

  try {
    await putWithAutoAccess(`${BLOB_PREFIX}${wish.id}.json`, JSON.stringify(wish));
    return NextResponse.json({ configured: true, wish }, { status: 201 });
  } catch (err) {
    console.error("Failed to save blessing to Vercel Blob:", err);
    return NextResponse.json(
      { error: "Unable to save your blessing right now. Please try again." },
      { status: 500 }
    );
  }
}
