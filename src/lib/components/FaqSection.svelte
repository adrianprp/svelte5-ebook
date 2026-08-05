<script>
    import FaqItem from "./FaqItem.svelte";
    import Button from "./Button.svelte";

    const faqs = [
        {
            question: "What will I learn from this ebook?",
            answer: "This ebook is a practical guide to relocating to Romania, from visas, residency, and local administration to housing, work, finances, and settling into Romanian life. Whether you are moving for work, study, retirement, or a fresh start, it gives you a clear path through the process.",
        },
        {
            question: "Who is this ebook for?",
            answer: "It is for expats, students, professionals, remote workers, retirees, and families considering a short-term or permanent move to Romania. It is especially useful if you want to avoid common relocation mistakes and arrive prepared.",
        },
        {
            question: "How much does the ebook cost?",
            answer: "The ebook costs €10. Your one-time purchase gives you immediate access to every chapter, practical checklist, and resource included in the Romania relocation guide.",
        },
        {
            question: "Is the information in the ebook up-to-date?",
            answer: "Yes. The guide is reviewed regularly to reflect changes to Romanian residency procedures, visa requirements, taxes, and other practical relocation information.",
        },
        {
            question: "Can I get a refund if I'm not satisfied?",
            answer: "Absolutely. We offer a 30-day money-back guarantee. If the ebook does not meet your expectations, contact us within 30 days of purchase for a full refund—no questions asked.",
        },
    ];

    let questionCurrentlyExpanded = $state(-1);

    const handleCurrentQuestion = (index) => {
        if (questionCurrentlyExpanded === index) {
            questionCurrentlyExpanded = -1;
        } else {
            questionCurrentlyExpanded = index;
        }
    };
</script>

<section class="faq-section">
    <h2 class="mb-l">Frequently asked questions</h2>
    <div class="faq-container">
        {#each faqs as faq, index}
            <FaqItem
                {faq}
                isExpanded={index === questionCurrentlyExpanded}
                onclick={() => handleCurrentQuestion(index)}
            ></FaqItem>
        {/each}
    </div>
    <div class="additional-info mt-m">
        <Button>Purchase</Button>

        <p class="mt-m">Any other questions?</p>
        <a href="/"> <p>Hit me up!</p></a>
    </div>
</section>

<style>
    .faq-section {
        padding: 34px 5% 64px;
    }

    .faq-container {
        width: 100%;
    }

    .additional-info {
        display: flex;
        flex-direction: column;
        align-items: center;
        color: grey;
    }

</style>
