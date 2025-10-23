"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { initializePaystackTransaction } from "@/lib/paystack";
import { toast } from "sonner";

const CheckoutPage = () => {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!email || !amount) {
      toast.error("Please provide email and amount");
      return;
    }

    setLoading(true);

    try {
      const amountInKobo = parseFloat(amount) * 100;

      const result = await initializePaystackTransaction({
        email,
        amount: amountInKobo,
      });

      if (result.success && result.data) {
        toast.success("Redirecting to payment...");
        window.location.href = result.data.authorization_url;
      } else {
        toast.error(result.error || "Failed to initialize payment");
      }
    } catch (error) {
      toast.error("An error occurred");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 border rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="customer@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium mb-2">
            Amount (NGN)
          </label>
          <Input
            id="amount"
            type="number"
            placeholder="5000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <Button onClick={handleCheckout} disabled={loading} className="w-full">
          {loading ? "Processing..." : "Pay with Paystack"}
        </Button>
      </div>
    </div>
  );
};

export default CheckoutPage;
