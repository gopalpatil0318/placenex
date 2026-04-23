"use server";

/**
 * Server action for demo form submission.
 * Calls the Express backend API — URL is server-only (never sent to client).
 */

const BACKEND_URL = process.env.BACKEND_API_URL || "http://localhost:4000/api";

export type DemoActionResult = {
  success: boolean;
  message: string;
};

export async function submitDemoRequest(payload: {
  college_name: string;
  contact_person: string;
  designation: string;
  college_type: string;
  email: string;
  phone: string;
  number_of_students?: number | null;
  city?: string;
  state?: string;
  preferred_demo_date?: string;
  preferred_demo_time?: string;
  referral_source?: string;
  website?: string;
}): Promise<DemoActionResult> {
  try {
    const res = await fetch(`${BACKEND_URL}/public/demo-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const body = await res.json();

    if (!res.ok) {
      // 409 = duplicate, 429 = rate limit, 422 = validation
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
