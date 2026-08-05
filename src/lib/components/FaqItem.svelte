<script>
    import chevronDown from "$assets/chevron-down.svg";

    let { faq, isExpanded, ...props } = $props();
</script>

<button class="container" class:container-expanded={isExpanded} {...props}>
    <div class="question-and-answer">
        <p class="question mb-s">{faq.question}</p>
        <p class="answer">
            {faq.answer}
        </p>
    </div>
    <img src={chevronDown} alt="" />
</button>

<style>
    .container {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        width: 100%;
        padding: 12px 0;
        border-bottom: 1px solid grey;
        text-align: left;
    }

    .question-and-answer {
        min-width: 0;
        padding-right: 32px;
        flex: 1;
    }

    .answer {
        max-height: 0;
        overflow: hidden;
        opacity: 0;
        transition:
            max-height 0.3s ease-out,
            opacity 0.3s ease-out;
    }

    button img {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        transition: transform 0.3s linear;
    }

    .question {
        font-weight: 600;
    }

    .container-expanded img {
        transform: rotate(180deg);
    }

    .container-expanded .answer {
        max-height: unset;
        opacity: 1;
    }
</style>
