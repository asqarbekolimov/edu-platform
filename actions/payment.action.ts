"use server";

import { connectToDatabase } from "@/lib/mongoose";
import stripe from "@/lib/stripe";
import { atachPayment, getCustomer } from "./customer.action";
import { generateNumbericId } from "@/lib/utils";

export const payment = async (
  price: number,
  clerkId: string,
  paymentMethod: string
) => {
  try {
    await connectToDatabase();
    const customer = await getCustomer(clerkId);
    await atachPayment(paymentMethod, customer.id);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: price * 100,
      currency: "usd",
      customer: customer.id,
      payment_method: paymentMethod,
      metadata: { orderId: generateNumbericId() },
    });

    return paymentIntent.client_secret;
  } catch (error) {
    throw new Error("Could not process payment");
  }
};

export const retrievePayment = async (pi: string) => {
  try {
    return await stripe.paymentIntents.retrieve(pi, {
      expand: ["payment_method"],
    });
  } catch (error) {
    throw new Error("Couldn't retrieve payment");
  }
};
