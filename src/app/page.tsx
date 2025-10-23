import { initializePaystackTransaction } from "@/lib/paystack";
import CheckoutPage from "./CheckoutPage";

const Page = async () => {
  const getCode = async () => {
    const ok = await initializePaystackTransaction({
      email: "ok@ok.com",
      amount: 5000,
    });

    if (ok.success && ok.data) {
      return ok.data || null;
    } else return null;
  };

  const payState = await getCode();
  console.log("payState", payState);

  return (
    <div>
      <h1>Home</h1>
      <CheckoutPage />
    </div>
  );
};

export default Page;
