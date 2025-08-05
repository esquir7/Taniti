document.addEventListener('DOMContentLoaded', () => {
    /* ===== Lodging Filter with Fade Effect ===== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const lodgingItems = document.querySelectorAll('.lodging-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const budget = button.dataset.budget;
            lodgingItems.forEach(item => {
                item.style.opacity = 0;
                setTimeout(() => {
                    const price = parseInt(item.dataset.price);
                    const type = item.dataset.type;
                    if (budget === 'all' || (budget === 'family' && type === 'family') || price <= budget) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                    item.style.opacity = 1;
                }, 300);
            });
        });
    });

    /* ===== Search Highlight ===== */
    const searchInput = document.querySelector('#searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', () => {
            const filter = searchInput.value.toLowerCase();
            const contentItems = document.querySelectorAll('h1, h2, h3, p, li');
            contentItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(filter) && filter.length > 0) {
                    item.innerHTML = item.textContent.replace(
                        new RegExp(filter, 'gi'),
                        match => `<mark>${match}</mark>`
                    );
                } else {
                    item.innerHTML = item.textContent;
                }
            });
        });
    }

    /* ===== Scroll to Top Button ===== */
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.id = 'scrollTopBtn';
    scrollTopBtn.innerHTML = '↑';
    document.body.appendChild(scrollTopBtn);

    window.onscroll = () => {
        if (document.documentElement.scrollTop > 200) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    };

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ===== Trip Booking Simulation ===== */
    const form = document.getElementById('tripForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const dates = document.getElementById('dates').value;
            const activities = Array.from(document.querySelectorAll('input[name="activity"]:checked'))
                                   .map(a => a.value)
                                   .join(', ') || "No activities selected";
            const notes = document.getElementById('notes').value || "None";

            document.getElementById('confirmation').style.display = 'block';
            document.getElementById('summaryText').innerHTML = `
                <strong>Name:</strong> ${name}<br>
                <strong>Dates:</strong> ${dates}<br>
                <strong>Activities:</strong> ${activities}<br>
                <strong>Notes:</strong> ${notes}
            `;
        });
    }
});
