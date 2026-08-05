<script>
    let { children, ...props } = $props();
    let isLoading = $state(false);
    let errorMessage = $state("");

    const handleCheckout = async () => {
        isLoading = true;
        errorMessage = "";

        try {
            const response = await fetch("/api/checkout", {
                method: "POST",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to start checkout.");
            }

            if (!data.checkoutUrl) {
                throw new Error("Stripe did not return a checkout URL.");
            }

            window.location.assign(data.checkoutUrl);
        } catch (error) {
            errorMessage =
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again.";
            isLoading = false;
        }
    };
</script>

<div class="checkout-action">
    <button
        {...props}
        onclick={handleCheckout}
        disabled={isLoading || props.disabled}
        aria-busy={isLoading}
    >
        {#if isLoading}
            Redirecting…
        {:else}
            {@render children?.()}
        {/if}
    </button>

    {#if errorMessage}
        <p class="error" role="alert">{errorMessage}</p>
    {/if}
</div>

<style>
    button {
        background-color: black;
        color: white;
        padding: 20px 24px;
        font-weight: normal;
        font-size: 22px;
        text-transform: uppercase;
        transition: all 0.3s;
        border: 1px solid white;
    }

    button:hover {
        background-color: white;
        color: black;
    }

    button:disabled {
        cursor: wait;
        opacity: 0.65;
    }

    .checkout-action {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
    }

    .error {
        max-width: 320px;
        color: #c62828;
        font-size: 14px;
        text-align: center;
        text-transform: none;
    }
</style>
