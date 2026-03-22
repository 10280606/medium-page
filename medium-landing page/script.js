document.addEventListener("DOMContentLoaded", () => {
            // 1. Sticky Navigation Scroll Effect
            const navbar = document.querySelector(".navbar");
            const heroSection = document.querySelector(".hero");

            if (navbar && heroSection) {
                const heroHeight = heroSection.offsetHeight;

                window.addEventListener("scroll", () => {
                    if (window.scrollY > heroHeight - navbar.offsetHeight) {
                        navbar.classList.add("scrolled");
                    } else {
                        navbar.classList.remove("scrolled");
                    }
                });
            }

            // 2. Mobile Menu Toggle (if implemented in HTML/CSS)
            // For this MVP, we hid non-essential links via CSS. 
            // If a hamburger menu was requested, this is where its logic would go.
            // Example (assuming a button with class 'menu-toggle' and a nav with class 'nav-links'):
            // const menuToggle = document.querySelector('.menu-toggle');
            // const navLinks = document.querySelector('.nav-links');
            // if (menuToggle && navLinks) {
            //     menuToggle.addEventListener('click', () => {
            //         navLinks.classList.toggle('active');
            //     });
            // }

            // 3. "Read Time" Calculator for Articles
            const articleCards = document.querySelectorAll(".article-card");
            const wordsPerMinute = 200; // Average reading speed

            articleCards.forEach(card => {
                const articleBody = card.querySelector(".article-body p");
                const articleMeta = card.querySelector(".article-meta");

                if (articleBody && articleMeta) {
                    const textContent = articleBody.textContent;
                    const wordCount = textContent.split(/\s+/).filter(word => word.length > 0).length;
                    const readTimeMinutes = Math.ceil(wordCount / wordsPerMinute);

                    // Assuming the meta already has a date, append read time
                    const currentMeta = articleMeta.textContent;
                    // Only add read time if it's not already present (to avoid duplicates on re-run)
                    if (!currentMeta.includes('min read')) {
                        articleMeta.textContent = '${currentMeta} · ${readTimeMinutes} min read';
                    }
                    
                }
            });
        });