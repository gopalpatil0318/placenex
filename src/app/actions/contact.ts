"use server";

/**
 * Server action for contact form submission.
 * Calls the Express backend API — URL is server-only (never sent to client).
 */

const BACKEND_URL = process.env.BACKEND_API_URL || "http://localhost:4000/api";

export type ContactActionResult = {
  success: boolean;
  message: string;
};

export async function submitContactInquiry(payload: {
  name: string;
  email: string;
  phone: string;
  subject?: string;
  message: string;
  website?: string;
}): Promise<ContactActionResult> {
  try {
    const res = await fetch(`${BACKEND_URL}/public/contact-inquiry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const body = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: body.error || body.message || "Something went wrong. Please try again.",
      };
    }

    return { success: true, message: body.message };
  } catch {
    return {
      success: false,
      message: "Unable to connect. Please check your internet and try again.",
    };
  }
}
