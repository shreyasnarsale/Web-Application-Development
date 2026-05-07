document.addEventListener('DOMContentLoaded', () => {
    // Pricing Data
    const offersData = [
        {
            title: "1kW Home Basic",
            target: "Small Homes",
            price: "₹45,000",
            features: ["2-3 Solar Panels", "1kVA Inverter", "Basic Installation", "1 Year Maintenance"]
        },
        {
            title: "3kW Home Standard",
            target: "Medium Homes",
            price: "₹1,20,000",
            features: ["6-8 Solar Panels", "3kVA Inverter", "Net Metering Setup", "3 Year Maintenance"]
        },
        {
            title: "5kW Home Premium",
            target: "Large Villas",
            price: "₹2,10,000",
            features: ["12-15 Solar Panels", "5kVA Smart Inverter", "Battery Backup", "5 Year Maintenance"]
        },
        {
            title: "10kW+ Commercial",
            target: "Businesses",
            price: "Custom Quote",
            features: ["High Efficiency Panels", "Grid-Tied System", "Tax Benefit Docs", "Priority Support"]
        }
    ];

    const viewOffersBtn = document.getElementById('viewOffersBtn');
    const offersModalContainer = document.getElementById('modalOffersContainer');
    let modalInstance = null;

    if (viewOffersBtn) {
        viewOffersBtn.addEventListener('click', () => {
            // Populate Modal Content dynamically
            offersModalContainer.innerHTML = '';
            
            offersData.forEach(offer => {
                const featuresList = offer.features.map(f => `<li><i class="fas fa-check text-success me-2"></i>${f}</li>`).join('');
                
                const cardHTML = `
                    <div class="col-md-6">
                        <div class="card pricing-card h-100 shadow-sm">
                            <div class="card-body">
                                <h5 class="card-title fw-bold text-success">${offer.title}</h5>
                                <h6 class="card-subtitle mb-2 text-muted">Best for: ${offer.target}</h6>
                                <div class="price-tag my-3">${offer.price} <small class="text-muted fs-6 fw-normal">/ setup</small></div>
                                <ul class="list-unstyled mb-0">
                                    ${featuresList}
                                </ul>
                            </div>
                        </div>
                    </div>
                `;
                offersModalContainer.innerHTML += cardHTML;
            });

            // Initialize and show the modal if not already done
            if (!modalInstance) {
                modalInstance = new bootstrap.Modal(document.getElementById('offersModal'));
            }
            modalInstance.show();
        });
    }

    const requestQuoteBtn = document.getElementById('requestQuoteBtn');
    if (requestQuoteBtn) {
        requestQuoteBtn.addEventListener('click', () => {
            alert('Thank you for your interest! A solar expert will contact you within 24 hours with a custom quote.');
            if (modalInstance) {
                modalInstance.hide();
            }
        });
    }

    // Add subtle reveal animations on scroll
    const serviceCards = document.querySelectorAll('.service-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});
