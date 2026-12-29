
import { NextResponse } from "next/server";
import { google } from "googleapis";

export const runtime = "nodejs";

// Decode Gmail URL-safe Base64
function decodeBase64(str) {
  if (!str) return "";

  return Buffer.from(str, "base64url").toString("utf-8");
}

// Recursively extract email body, preferring HTML
function getBody(payload) {
  if (!payload) return "";

  if (payload.mimeType === "text/html" && payload.body?.data) {
    return decodeBase64(payload.body.data);
  }

  if (payload.parts) {
    // Search nested parts for HTML first
    for (const part of payload.parts) {
      const html = getBody(part);

      if (html && part.mimeType === "text/html") {
        return html;
      }
    }

    // Search nested parts for plain text
    for (const part of payload.parts) {
      const text = getBody(part);

      if (text) return text;
    }
  }

  if (payload.mimeType === "text/plain" && payload.body?.data) {
    return decodeBase64(payload.body.data);
  }

  return "";
}

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const from = url.searchParams.get("from");

    const subjects = [
      "Important: How to update your Netflix Household",
      "Your Netflix temporary access code",
    ];

    // Validate email
    if (!from) {
      return NextResponse.json(
        { error: "Missing 'from' query" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Check required environment variables
    const requiredVariables = [
      "GOOGLE_CLIENT_ID",
      "GOOGLE_CLIENT_SECRET",
      "GMAIL_REFRESH_TOKEN",
      "GMAIL_USER",
    ];

    const missingVariables = requiredVariables.filter(
      (key) => !process.env[key]
    );

    if (missingVariables.length > 0) {
      console.error("Missing environment variables:", missingVariables);

      return NextResponse.json(
        { error: "Server authentication configuration incomplete" },
        { status: 500 }
      );
    }

    // Initialize Google OAuth
    const oAuth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      "https://developers.google.com/oauthplayground"
    );

    oAuth2Client.setCredentials({
      refresh_token: process.env.GMAIL_REFRESH_TOKEN,
    });

    // Google OAuth automatically refreshes expired access tokens
    // when the Gmail API needs them.

    const gmail = google.gmail({
      version: "v1",
      auth: oAuth2Client,
    });

    // Search for the latest matching Netflix email
    const query = `from:netflix.com to:${from} (${subjects
      .map((subject) => `"${subject}"`)
      .join(" OR ")})`;

    const listRes = await gmail.users.messages.list({
      userId: process.env.GMAIL_USER,
      q: query,
      maxResults: 1,
    });

    const messages = listRes.data.messages;

    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: "No emails found" },
        { status: 404 }
      );
    }

    // Fetch latest matching email
    const msg = await gmail.users.messages.get({
      userId: process.env.GMAIL_USER,
      id: messages[0].id,
      format: "full",
    });

    const headers = msg.data.payload?.headers || [];
    const snippet = msg.data.snippet || "";
    const body = getBody(msg.data.payload);

    return NextResponse.json({
      id: messages[0].id,
      headers,
      snippet,
      body,
    });

  } catch (err) {
    const oauthError =
      err.response?.data?.error ||
      err.errors?.[0]?.reason ||
      "";

    console.error("Gmail API error:", {
      message: err.message,
      code: err.code,
      status: err.response?.status,
      oauthError,
    });

    // Detect revoked or invalid refresh token
    if (
      oauthError === "invalid_grant" ||
      err.message?.includes("invalid_grant")
    ) {
      return NextResponse.json(
        {
          error:
            "Google authentication expired or was revoked. Reauthorization is required.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: "Failed to fetch email" },
      { status: 500 }
    );
  }
}
