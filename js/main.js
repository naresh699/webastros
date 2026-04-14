/* =====================================================
   WEBASTROS — Site JavaScript
   ===================================================== */

// === Mobile Menu Toggle ===
function toggleMobileMenu() {
    document.body.classList.toggle('menu-open');
}

// Close mobile menu on resize to desktop
window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
        document.body.classList.remove('menu-open');
    }
});

// Close mobile menu on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.body.classList.remove('menu-open');
    }
});

// === DOM Readiness ===
document.addEventListener('DOMContentLoaded', () => {
    // 1. Auto-active nav highlighting
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('[data-nav-link]');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.remove('text-gray-500', 'hover:text-black', 'hover:scale-105');
            link.classList.add('text-black', 'border-b-2', 'border-black', 'pb-1');
        }
    });

    // 2. Interactive Terminal Title (Typewriter Effect)
    const terminalTitle = document.getElementById('terminal-title');
    if (terminalTitle) {
        const textToType = terminalTitle.getAttribute('data-text') || terminalTitle.innerText;
        terminalTitle.innerText = '';
        let charIndex = 0;
        
        function typeWriter() {
            if (charIndex < textToType.length) {
                terminalTitle.innerText += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 40);
            }
        }
        // Small delay before starting
        setTimeout(typeWriter, 500);
    }

    // 3. Blog Search Filtering
    const blogSearch = document.getElementById('blog-search');
    if (blogSearch) {
        const articles = document.querySelectorAll('article');
        blogSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            articles.forEach(article => {
                const content = article.innerText.toLowerCase();
                const isMatch = content.includes(query);
                article.style.display = isMatch ? 'block' : 'none';
                
                // Toggle divider if it exists after article
                const divider = article.nextElementSibling;
                if (divider && divider.classList.contains('bg-black')) {
                    divider.style.display = isMatch ? 'block' : 'none';
                }
            });
        });
    }

    // 4. Newsletter Submission
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input');
            const submitBtn = newsletterForm.querySelector('button');
            const originalBtnText = submitBtn.innerText;
            
            submitBtn.innerText = 'INITIALIZING...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert(`TRANSMISSION SECURED: ${emailInput.value} has been added to the WEBASTROS network.`);
                submitBtn.innerText = 'CONNECTED';
                emailInput.value = '';
                // reset button after 5 seconds
                setTimeout(() => {
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                }, 5000);
            }, 800);
        });
    }

    // 5. Capability Drawer Logic
    const drawer = document.getElementById('capability-drawer');
    const overlay = document.getElementById('drawer-overlay');
    const closeBtn = document.getElementById('close-drawer');
    const capabilityItems = document.querySelectorAll('[data-capability]');

    const capabilityData = {
        'web-app': {
            index: '01',
            title: 'Web & App',
            content: `
                <p>Our engineering approach prioritizes atomic design and radical performance. We build distributed systems using Next.js and React that handle millions of concurrent requests while maintaining sub-second interaction times.</p>
                <p>From custom CRM integrations to high-performance mobile apps, we ensure your digital storefront is as robust as it is beautiful.</p>
                <ul class="list-disc pl-5 space-y-2 mt-4 text-sm md:text-base">
                    <li>Dynamic Next.js Architectures</li>
                    <li>High-Fidelity Mobile Apps (iOS/Android)</li>
                    <li>Robust API & Backend Integration</li>
                    <li>Performance-First Engineering</li>
                </ul>
            `
        },
        'ai-automation': {
            index: '02',
            title: 'AI & Automation',
            content: `
                <p>AI is no longer optional; it's the engine of modern productivity. We integrate advanced Large Language Models (LLMs) and autonomous agent workflows into your existing business architecture.</p>
                <p>Our solutions automate complex decision-making processes, provide predictive operational insights, and deliver personalized user experiences at an unprecedented scale.</p>
                <ul class="list-disc pl-5 space-y-2 mt-4 text-sm md:text-base">
                    <li>Custom LLM Integrations (OpenAI, Anthropic, Gemini)</li>
                    <li>Autonomous Agent Orchestration</li>
                    <li>Predictive Operational Analytics</li>
                    <li>Workflow Automation Pipelines</li>
                </ul>
            `
        },
        'growth': {
            index: '03',
            title: 'Growth',
            content: `
                <p>Real growth is measured by sustainable market capture. We leverage data science and behavioral analytics to identify untapped market verticals and optimize conversion funnels.</p>
                <p>Our growth strategies are engineered to increase customer lifetime value (CLV) through radical transparency and precision targeting, ensuring every touchpoint drives tangible business results.</p>
                <ul class="list-disc pl-5 space-y-2 mt-4 text-sm md:text-base">
                    <li>Data-Driven Marketing Strategies</li>
                    <li>Conversion Rate Optimization (CRO)</li>
                    <li>Predictive Behavioral Analytics</li>
                    <li>Market Vertical Expansion</li>
                </ul>
            `
        }
    };

    function openDrawer(id) {
        const data = capabilityData[id];
        if (!data) return;

        document.getElementById('drawer-index').innerText = data.index;
        document.getElementById('drawer-title').innerText = data.title;
        document.getElementById('drawer-content').innerHTML = data.content;

        drawer.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    }

    function closeDrawer() {
        drawer.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = ''; // Restore scroll
    }

    capabilityItems.forEach(item => {
        item.addEventListener('click', () => {
            const id = item.getAttribute('data-capability');
            openDrawer(id);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    // 5. Digital Infrastructure (Demo Page Phone Input)
    if (document.querySelector("#demo-phone") && window.intlTelInput) {
        window.intlTelInput(document.querySelector("#demo-phone"), {
            initialCountry: "us",
            separateDialCode: true,
            countrySearch: true,
            utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@23.0.1/build/js/utils.js"
        });
    }
});
