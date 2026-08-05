import { PRICE_ID, SECRET_STRIPE_KEY } from "$env/static/private";
import { json } from "@sveltejs/kit";
import Stripe from "stripe";

const stripe = new Stripe(SECRET_STRIPE_KEY)

export const POST = async ({ url }) => {
    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: [
                {
                    price: PRICE_ID,
                    quantity: 1
                }
            ],
            mode: "payment",
            success_url: `${url.origin}/checkout/success`,
            cancel_url: `${url.origin}/checkout/failure`
        })

        if (!session.url) {
            throw new Error("Stripe did not return a checkout URL")
        }

        return json({ checkoutUrl: session.url })
    } catch (error) {
        console.error("Failed to create Stripe Checkout Session:", error)

        return json(
            { message: "Checkout is temporarily unavailable. Please try again." },
            { status: 500 }
        )
    }
}
