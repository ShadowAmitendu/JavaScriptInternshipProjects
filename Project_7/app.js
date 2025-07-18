const toggles = document.querySelectorAll('.toggle');

toggles.forEach(button => {
    button.addEventListener('click', () => {
        const clickedFaq = button.closest('.faq');

        // Close all other FAQs
        document.querySelectorAll('.faq').forEach(faq => {
            if (faq !== clickedFaq) {
                faq.classList.remove('open');
                faq.querySelector('.answer').style.maxHeight = null;
            }
        });

        const answer = clickedFaq.querySelector('.answer');
        const isOpen = clickedFaq.classList.contains('open');

        if (isOpen) {
            // Close
            clickedFaq.classList.remove('open');
            answer.style.maxHeight = null;
        } else {
            // Open
            clickedFaq.classList.add('open');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});
