document.addEventListener("DOMContentLoaded", () => {

    // ====================== ORIGINAL FEATURES ======================

    // Loader
    const loader = document.getElementById("loader");
    window.addEventListener("load", () => {
        loader.style.opacity = "0";
        setTimeout(() => loader.style.visibility = "hidden", 500);
    });

    // Hamburger Menu
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("toggle");
    });

    // Dark/Light Mode
    const themeToggle = document.getElementById("theme-toggle");
    const currentTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    themeToggle.innerHTML = currentTheme === "dark" ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

    themeToggle.addEventListener("click", () => {
        const theme = document.documentElement.getAttribute("data-theme");
        const newTheme = theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        themeToggle.innerHTML = newTheme === "dark" ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });

    // Scroll Reveal + Counters + Progress
    const revealItems = document.querySelectorAll(".scroll-reveal");
    const counters = document.querySelectorAll(".counter");
    let counterStarted = false;

    const startCounters = () => {
        if (counterStarted) return;
        counterStarted = true;

        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            let count = 0;
            const increment = target / 60;

            const update = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    setTimeout(update, 25);
                } else {
                    counter.innerText = target.toLocaleString() + (target === 100000 ? "" : "+");
                }
            };
            update();
        });
    };

    const runProgressBar = () => {
        const progressBar = document.querySelector(".progress-bar");
        if (progressBar) {
            const goal = progressBar.getAttribute("data-goal");
            progressBar.style.width = goal + "%";
            document.getElementById("progress-percent").innerText = goal + "%";
        }
    };

    const scanElements = () => {
        const triggerBottom = window.innerHeight * 0.8;
        revealItems.forEach(item => {
            if (item.getBoundingClientRect().top < triggerBottom) {
                item.classList.add("revealed");

                if (item.closest(".stats-section") && !counterStarted) {
                    startCounters();
                }
                if (item.closest(".donate-section")) {
                    runProgressBar();
                }
            }
        });
    };

    window.addEventListener("scroll", scanElements);
    scanElements();

    // Success Stories Slider
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove("active"));
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
    };

    document.getElementById("next-slide").addEventListener("click", () => showSlide(currentSlide + 1));
    document.getElementById("prev-slide").addEventListener("click", () => showSlide(currentSlide - 1));
    setInterval(() => showSlide(currentSlide + 1), 6000);

    // Donation Amount Buttons
    const amtButtons = document.querySelectorAll(".amount-btn");
    const customAmountInput = document.getElementById("custom-amount");

    amtButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            amtButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            if (btn.id === "custom-btn") {
                customAmountInput.style.display = "block";
                customAmountInput.focus();
            } else {
                customAmountInput.style.display = "none";
            }
        });
    });

    // Forms
    document.getElementById("donation-form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("🎉 Thank you for your generous donation! Your support saves lives.");
    });

    document.getElementById("contact-form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("✅ Message received! We'll get back to you shortly.");
    });

    // Volunteer Form Validation
    const volForm = document.getElementById("volunteer-form");
    volForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        const name = document.getElementById("vol-name");
        const email = document.getElementById("vol-email");
        const phone = document.getElementById("vol-phone");

        if (name.value.trim().length < 3) {
            name.parentElement.classList.add("invalid");
            isValid = false;
        } else name.parentElement.classList.remove("invalid");

        if (!/^\S+@\S+\.\S+$/.test(email.value)) {
            email.parentElement.classList.add("invalid");
            isValid = false;
        } else email.parentElement.classList.remove("invalid");

        if (!/^\d{10,15}$/.test(phone.value.replace(/[-+ ]/g, ""))) {
            phone.parentElement.classList.add("invalid");
            isValid = false;
        } else phone.parentElement.classList.remove("invalid");

        if (isValid) {
            alert("🐾 Application submitted successfully! Welcome to the RescuPaws family.");
            volForm.reset();
        }
    });

    // Lightbox (Original Gallery)
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.querySelector(".lightbox-close");

    lightboxClose.addEventListener("click", () => lightbox.classList.remove("active"));
    lightbox.addEventListener("click", (e) => {
        if (e.target !== lightboxImg) lightbox.classList.remove("active");
    });

    // Accordion
    document.querySelectorAll(".accordion-header").forEach(header => {
        header.addEventListener("click", () => {
            header.parentElement.classList.toggle("active");
        });
    });

    // Back to Top
    const bttButton = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        bttButton.style.display = window.scrollY > 500 ? "flex" : "none";
    });
    bttButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ====================== NEW ADVANCED FEATURES ======================

    // Impact Calculator in Donate Section
    function updateImpact(amount) {
        const impactDiv = document.getElementById("impact-display");
        if (!impactDiv) return;
        
        let message = "";
        if (amount >= 100) message = "🎯 You can fund a full week of medical care for one animal!";
        else if (amount >= 50) message = "🦴 You can provide nutritious food for 10 animals for a week.";
        else if (amount >= 25) message = "🐾 You can help vaccinate and deworm 3 rescued animals.";
        else message = "❤️ Your donation helps provide emergency care.";

        impactDiv.innerHTML = `<strong>Impact:</strong> ${message}`;
    }

    // Donation Amount Buttons with Impact
    amtButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            amtButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const amount = btn.id === "custom-btn" ? 0 : parseInt(btn.getAttribute("data-amount"));
            if (amount > 0) updateImpact(amount);

            if (btn.id === "custom-btn") {
                customAmountInput.style.display = "block";
                customAmountInput.focus();
            } else {
                customAmountInput.style.display = "none";
            }
        });
    });

    customAmountInput.addEventListener("input", () => {
        const val = parseInt(customAmountInput.value);
        if (val) updateImpact(val);
    });

    // Advanced Adoption System
    const animals = [
        { id: 1, name: "Buddy", type: "dog", age: "2 Years", breed: "Golden Retriever", img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=500", desc: "Friendly and energetic. Loves playing fetch!" },
        { id: 2, name: "Luna", type: "cat", age: "5 Months", breed: "Domestic Shorthair", img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=500", desc: "Sweet and cuddly. Perfect for apartment living." },
        { id: 3, name: "Rocky", type: "dog", age: "1 Year", breed: "Border Collie", img: "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&q=80&w=500", desc: "Intelligent and active. Needs lots of exercise." },
        { id: 4, name: "Milo", type: "cat", age: "3 Years", breed: "Maine Coon", img: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=500", desc: "Gentle giant who loves belly rubs." },
        { id: 5, name: "Bella", type: "dog", age: "4 Years", breed: "Labrador", img: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=500", desc: "Calm and affectionate. Great with kids." }
    ];

    function renderAnimals(filteredAnimals) {
        const container = document.getElementById("animal-grid");
        if (!container) return;
        container.innerHTML = "";

        filteredAnimals.forEach(animal => {
            const card = document.createElement("div");
            card.className = "animal-card scroll-reveal";
            card.innerHTML = `
                <img src="${animal.img}" alt="${animal.name}">
                <div class="animal-info">
                    <h3>${animal.name}</h3>
                    <p><strong>Age:</strong> ${animal.age} | <strong>Breed:</strong> ${animal.breed}</p>
                    <button class="btn btn-sm view-animal" data-id="${animal.id}">View Details</button>
                </div>
            `;
            container.appendChild(card);
        });

        // Add event listeners for modal
        document.querySelectorAll(".view-animal").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const animal = animals.find(a => a.id === parseInt(e.target.dataset.id));
                if (animal) {
                    document.getElementById("modal-img").src = animal.img;
                    document.getElementById("modal-name").textContent = animal.name;
                    document.getElementById("modal-details").innerHTML = `
                        <p><strong>Age:</strong> ${animal.age}</p>
                        <p><strong>Breed:</strong> ${animal.breed}</p>
                        <p>${animal.desc}</p>
                    `;
                    document.getElementById("animal-modal").style.display = "flex";
                }
            });
        });
    }

    // Filter System
    const searchInput = document.getElementById("search-input");
    const typeFilter = document.getElementById("type-filter");

    function filterAnimals() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : "";
        const type = typeFilter ? typeFilter.value : "all";

        const filtered = animals.filter(animal => {
            const matchesSearch = animal.name.toLowerCase().includes(searchTerm) || 
                                animal.breed.toLowerCase().includes(searchTerm);
            const matchesType = type === "all" || animal.type === type;
            return matchesSearch && matchesType;
        });

        renderAnimals(filtered);
    }

    if (searchInput) searchInput.addEventListener("input", filterAnimals);
    if (typeFilter) typeFilter.addEventListener("change", filterAnimals);

    // Initial render
    renderAnimals(animals);

    // Animal Modal Close
    const modal = document.getElementById("animal-modal");
    const modalClose = document.querySelector(".modal-close");
    if (modalClose) {
        modalClose.addEventListener("click", () => modal.style.display = "none");
    }
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });

    // Enhanced Gallery
    const galleryGrid = document.getElementById("gallery-grid");
    if (galleryGrid) {
        const galleryImages = [
            "https://images.unsplash.com/photo-1517849845537-4d257902454a",
            "https://images.unsplash.com/photo-1533738363-b7f9aef128ce",
            "https://images.unsplash.com/photo-1444212477490-ca407925329e",
            "https://images.unsplash.com/photo-1574158622643-69d34d72650a"
        ];

        galleryImages.forEach(src => {
            const item = document.createElement("div");
            item.className = "gallery-item";
            item.innerHTML = `<img src="${src}?auto=format&fit=crop&q=80&w=400" alt="Gallery Image">`;
            item.addEventListener("click", () => {
                lightboxImg.src = src;
                lightbox.classList.add("active");
            });
            galleryGrid.appendChild(item);
        });
    }

    // Newsletter
    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("🎉 Thank you for subscribing! You'll receive our latest updates.");
            newsletterForm.reset();
        });
    }

    // Floating Adopt Button
    const floatingBtn = document.getElementById("floating-adopt");
    if (floatingBtn) {
        floatingBtn.style.display = "flex";
        floatingBtn.addEventListener("click", () => {
            document.getElementById("adoption").scrollIntoView({ behavior: "smooth" });
        });
    }

    // Final Scroll Handler (enhanced)
    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            bttButton.style.display = "flex";
        } else {
            bttButton.style.display = "none";
        }
    });
});