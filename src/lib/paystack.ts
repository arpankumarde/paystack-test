"use server";

interface InitializeTransactionParams {
  email: string;
  amount: number; // Amount in kobo (smallest currency unit)
}

export interface PaystackResponse {
  status: boolean;
  message: string;
  data: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}

export async function initializePaystackTransaction({
  email,
  amount,
}: InitializeTransactionParams) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;

  if (!secretKey) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }

  try {
    const response = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          amount,
        }),
      }
    );

    const data: PaystackResponse = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to initialize transaction");
    }

    return {
      success: true,
      data: data.data,
    };
  } catch (error) {
    console.error("Paystack initialization error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "An error occurred",
    };
  }
}
