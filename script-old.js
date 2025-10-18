function chooseDevice(device) {
    const mainTitle = document.getElementById('main-title');
    const mainSubtitle = document.getElementById('main-subtitle');
    const mainContent = document.getElementById('main-content');

    if (device === 'Laptop') {
        mainTitle.textContent = 'Choose Your Laptop Use Case';
        mainSubtitle.textContent = 'Select the primary purpose for your laptop';
        mainContent.innerHTML = `
            <div class="choice-section">
                <div class="choice-card" onclick="selectUseCase('Video Editing', 'Laptop')">
                    <h2>Video Editing</h2>
                    <p>High-performance laptops for editing and rendering videos.</p>
                </div>
                <div class="choice-card" onclick="selectUseCase('Gaming', 'Laptop')">
                    <h2>Gaming</h2>
                    <p>Powerful laptops designed for gaming enthusiasts.</p>
                </div>
                <div class="choice-card" onclick="selectUseCase('Office Work', 'Laptop')">
                    <h2>Office Work</h2>
                    <p>Reliable laptops for productivity and multitasking.</p>
                </div>
                <div class="choice-card" onclick="selectUseCase('Student', 'Laptop')">
                    <h2>Student</h2>
                    <p>Affordable laptops for studying and everyday tasks.</p>
                </div>
            </div>
            <button class="back-button" onclick="goBack()">Back</button>
        `;
        history.pushState({ page: 'Laptop' }, '', '');
    } else if (device === 'Desktop') {
        mainTitle.textContent = 'Choose Your Desktop Use Case';
        mainSubtitle.textContent = 'Select the primary purpose for your desktop';
        mainContent.innerHTML = `
            <div class="choice-section">
                <div class="choice-card" onclick="selectUseCase('Video Editing', 'Desktop')">
                    <h2>Video Editing</h2>
                    <p>High-performance desktops for editing and rendering videos.</p>
                </div>
                <div class="choice-card" onclick="selectUseCase('Gaming', 'Desktop')">
                    <h2>Gaming</h2>
                    <p>Powerful desktops designed for gaming enthusiasts.</p>
                </div>
                <div class="choice-card" onclick="selectUseCase('Office Work', 'Desktop')">
                    <h2>Office Work</h2>
                    <p>Reliable desktops for productivity and multitasking.</p>
                </div>
                <div class="choice-card" onclick="selectUseCase('Student', 'Desktop')">
                    <h2>Student</h2>
                    <p>Affordable desktops for studying and everyday tasks.</p>
                </div>
                <div class="custom-card" onclick="selectUseCase('Custom PC', 'Desktop')">
                    <h2>Custom PC</h2>
                    <p>Build your own PC tailored to your specific needs and preferences.</p>
                </div>
            </div>
            <button class="back-button" onclick="goBack()">Back</button>
        `;
        history.pushState({ page: 'Desktop' }, '', '');
    }
}

function selectUseCase(useCase, device) {
    const mainTitle = document.getElementById('main-title');
    const mainSubtitle = document.getElementById('main-subtitle');
    const mainContent = document.getElementById('main-content');

    // If user chose a Desktop custom PC, keep custom behavior for now
    if (device === 'Desktop' && useCase === 'Custom PC') {
        mainTitle.textContent = 'Custom PC';
        mainSubtitle.textContent = 'We will add build options soon.';
        mainContent.innerHTML = `
            <p>For custom desktop builds we will provide options soon. For now, browse other desktop use-cases.</p>
            <button class="back-button" onclick="goBack()">Back</button>
        `;
        history.pushState({ page: `Custom-${useCase}-Desktop` }, '', '');
        return;
    }

    // For both Laptop and Desktop, present budget choices
    mainTitle.textContent = `Choose Your Budget for ${useCase}`;
    mainSubtitle.textContent = 'Select your budget range to see what you can get';
    mainContent.innerHTML = `
        <div class="choice-section">
            <div class="choice-card" onclick="showBudgetDetails('${useCase}', '30k-40k', '${device}')">
                <h2>₹30,000 - ₹40,000</h2>
                <p>Basic systems suitable for light tasks in ${useCase}.</p>
            </div>
            <div class="choice-card" onclick="showBudgetDetails('${useCase}', '40k-50k', '${device}')">
                <h2>₹40,000 - ₹50,000</h2>
                <p>Entry-level systems with better performance for small projects in ${useCase}.</p>
            </div>
            <div class="choice-card" onclick="showBudgetDetails('${useCase}', '50k-60k', '${device}')">
                <h2>₹50,000 - ₹60,000</h2>
                <p>Mid-range systems capable of handling moderate ${useCase} tasks.</p>
            </div>
            <div class="choice-card" onclick="showBudgetDetails('${useCase}', '60k-70k', '${device}')">
                <h2>₹60,000 - ₹70,000</h2>
                <p>High-performance systems for semi-professional ${useCase} tasks.</p>
            </div>
            <div class="choice-card" onclick="showBudgetDetails('${useCase}', '70k-100k', '${device}')">
                <h2>₹70,000 - ₹100,000</h2>
                <p>Premium systems for professional ${useCase} tasks and rendering.</p>
            </div>
        </div>
        <button class="back-button" onclick="goBack()">Back</button>
    `;
    // make history include the device so onpopstate can restore correctly
    history.pushState({ page: `Budget-${useCase}-${device}` }, '', '');
}

function showBudgetDetails(useCase, budgetRange, device = 'Laptop') {
    const mainTitle = document.getElementById('main-title');
    const mainSubtitle = document.getElementById('main-subtitle');
    const mainContent = document.getElementById('main-content');

    mainTitle.textContent = `Products for ${useCase} in Budget: ${budgetRange}`;
    mainSubtitle.textContent = 'Here are some products that match your criteria';

    // Define laptop products (kept from previous list, image: Laptop.png)
    const productsLaptop = [
        { name: "Laptop A", image: "Laptop.png", description: "High-performance laptop for video editing.", specs: ["Intel i7", "16GB RAM", "512GB SSD", "NVIDIA GTX 1650"], price: 65000 },
        { name: "Laptop B", image: "Laptop.png", description: "Budget-friendly laptop for office work.", specs: ["Intel i5", "8GB RAM", "256GB SSD", "Integrated Graphics"], price: 45000 },
        { name: "Laptop C", image: "Laptop.png", description: "Mid-range laptop for gaming.", specs: ["AMD Ryzen 5", "16GB RAM", "512GB SSD", "NVIDIA GTX 1660"], price: 55000 },
        { name: "Laptop D", image: "Laptop.png", description: "Affordable student laptop.", specs: ["Intel i3", "4GB RAM", "256GB SSD", "Integrated Graphics"], price: 35000 },
        { name: "Laptop E", image: "Laptop.png", description: "Premium laptop for professionals.", specs: ["Intel i9", "32GB RAM", "1TB SSD", "NVIDIA RTX 3060"], price: 95000 },
    ];

    // Define desktop products (image: Desktop.jpg)
    const productsDesktop = [
        { name: "Desktop A", image: "Desktop.jpg", description: "Entry desktop with a good CPU for office tasks.", specs: ["Intel i3", "8GB RAM", "1TB HDD + 256GB SSD"], price: 32000 },
        { name: "Desktop B", image: "Desktop.jpg", description: "Budget desktop for students and multitasking.", specs: ["Intel i5", "8GB RAM", "512GB SSD"], price: 42000 },
        { name: "Desktop C", image: "Desktop.jpg", description: "Mid-range desktop good for gaming & content creation.", specs: ["AMD Ryzen 5", "16GB RAM", "512GB SSD", "GTX 1660"], price: 56000 },
        { name: "Desktop D", image: "Desktop.jpg", description: "High-performance desktop for video editing.", specs: ["Intel i7", "32GB RAM", "1TB SSD", "RTX 3060"], price: 82000 },
        { name: "Desktop E", image: "Desktop.jpg", description: "Premium workstation-class desktop.", specs: ["Intel i9", "64GB RAM", "2TB SSD", "RTX 4080"], price: 150000 },
    ];

    // pick product list based on device
    const products = device === 'Desktop' ? productsDesktop : productsLaptop;

    // parse budgetRange like '30k-40k' into numbers
    const [minBudget, maxBudget] = budgetRange.split('-').map(b => parseInt(b.replace('k', '000')));

    const filteredProducts = products.filter(product => product.price >= minBudget && product.price <= maxBudget);

    const productCards = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <ul class="product-specs">
                ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
            <p class="product-price">₹${product.price.toLocaleString()}</p>
        </div>
    `).join('');

    mainContent.innerHTML = `
        <div class="product-grid">
            ${productCards.length > 0 ? productCards : '<p>No products available in this budget range.</p>'}
        </div>
        <button class="back-button" onclick="goBack()">Back</button>
    `;
}

// Back navigation: use history when available; otherwise, go to top-level selection
function goBack() {
    if (history.state) {
        history.back();
    } else {
        // No history state: show top-level choices
        const mainTitle = document.getElementById('main-title');
        const mainSubtitle = document.getElementById('main-subtitle');
        const mainContent = document.getElementById('main-content');
        mainTitle.textContent = 'Choose Your Device';
        mainSubtitle.textContent = 'Find the perfect device for your needs';
        mainContent.innerHTML = `
            <h2>What are you looking for?</h2>
            <div class="choice-section">
                <div class="choice-card" onclick="chooseDevice('Laptop')">
                    <h2>Laptop</h2>
                    <p>Portable, lightweight, and perfect for on-the-go use.</p>
                </div>
                <div class="choice-card" onclick="chooseDevice('Desktop')">
                    <h2>Desktop</h2>
                    <p>Powerful, upgradable, and ideal for home or office setups.</p>
                </div>
            </div>
        `;
    }
}

window.onpopstate = function () {
    const state = history.state;

    if (state) {
        const mainTitle = document.getElementById('main-title');
        const mainSubtitle = document.getElementById('main-subtitle');
        const mainContent = document.getElementById('main-content');

        if (state.page === 'Laptop') {
            mainTitle.textContent = 'Choose Your Laptop Use Case';
            mainSubtitle.textContent = 'Select the primary purpose for your laptop';
            mainContent.innerHTML = `
                <div class="choice-section">
                    <div class="choice-card" onclick="selectUseCase('Video Editing', 'Laptop')">
                        <h2>Video Editing</h2>
                        <p>High-performance laptops for editing and rendering videos.</p>
                    </div>
                    <div class="choice-card" onclick="selectUseCase('Gaming', 'Laptop')">
                        <h2>Gaming</h2>
                        <p>Powerful laptops designed for gaming enthusiasts.</p>
                    </div>
                    <div class="choice-card" onclick="selectUseCase('Office Work', 'Laptop')">
                        <h2>Office Work</h2>
                        <p>Reliable laptops for productivity and multitasking.</p>
                    </div>
                    <div class="choice-card" onclick="selectUseCase('Student', 'Laptop')">
                        <h2>Student</h2>
                        <p>Affordable laptops for studying and everyday tasks.</p>
                    </div>
                </div>
                <button class="back-button" onclick="goBack()">Back</button>
            `;
        } else if (state.page === 'Desktop') {
            mainTitle.textContent = 'Choose Your Desktop Use Case';
            mainSubtitle.textContent = 'Select the primary purpose for your desktop';
            mainContent.innerHTML = `
                <div class="choice-section">
                    <div class="choice-card" onclick="selectUseCase('Video Editing', 'Desktop')">
                        <h2>Video Editing</h2>
                        <p>High-performance desktops for editing and rendering videos.</p>
                    </div>
                    <div class="choice-card" onclick="selectUseCase('Gaming', 'Desktop')">
                        <h2>Gaming</h2>
                        <p>Powerful desktops designed for gaming enthusiasts.</p>
                    </div>
                    <div class="choice-card" onclick="selectUseCase('Office Work', 'Desktop')">
                        <h2>Office Work</h2>
                        <p>Reliable desktops for productivity and multitasking.</p>
                    </div>
                    <div class="choice-card" onclick="selectUseCase('Student', 'Desktop')">
                        <h2>Student</h2>
                        <p>Affordable desktops for studying and everyday tasks.</p>
                    </div>
                    <div class="custom-card" onclick="selectUseCase('Custom PC', 'Desktop')">
                        <h2>Custom PC</h2>
                        <p>Build your own PC tailored to your specific needs and preferences.</p>
                    </div>
                </div>
                <button class="back-button" onclick="goBack()">Back</button>
            `;
        } else if (state.page && state.page.startsWith('Budget-')) {
            // state.page format: Budget-<useCase>-<device>
            const parts = state.page.split('-');
            const useCase = parts[1];
            const device = parts[2] || 'Laptop';

            mainTitle.textContent = `Choose Your Budget for ${useCase}`;
            mainSubtitle.textContent = 'Select your budget range to see what you can get';
            mainContent.innerHTML = `
                <div class="choice-section">
                    <div class="choice-card" onclick="showBudgetDetails('${useCase}', '30k-40k', '${device}')">
                        <h2>₹30,000 - ₹40,000</h2>
                        <p>Basic systems suitable for light tasks in ${useCase}.</p>
                    </div>
                    <div class="choice-card" onclick="showBudgetDetails('${useCase}', '40k-50k', '${device}')">
                        <h2>₹40,000 - ₹50,000</h2>
                        <p>Entry-level systems with better performance for small projects in ${useCase}.</p>
                    </div>
                    <div class="choice-card" onclick="showBudgetDetails('${useCase}', '50k-60k', '${device}')">
                        <h2>₹50,000 - ₹60,000</h2>
                        <p>Mid-range systems capable of handling moderate ${useCase} tasks.</p>
                    </div>
                    <div class="choice-card" onclick="showBudgetDetails('${useCase}', '60k-70k', '${device}')">
                        <h2>₹60,000 - ₹70,000</h2>
                        <p>High-performance systems for semi-professional ${useCase} tasks.</p>
                    </div>
                    <div class="choice-card" onclick="showBudgetDetails('${useCase}', '70k-100k', '${device}')">
                        <h2>₹70,000 - ₹100,000</h2>
                        <p>Premium systems for professional ${useCase} tasks and rendering.</p>
                    </div>
                </div>
                <button class="back-button" onclick="goBack()">Back</button>
            `;
        } else {
            // fallback: top-level
            const mainTitle = document.getElementById('main-title');
            const mainSubtitle = document.getElementById('main-subtitle');
            const mainContent = document.getElementById('main-content');
            mainTitle.textContent = 'Choose Your Device';
            mainSubtitle.textContent = 'Find the perfect device for your needs';
            mainContent.innerHTML = `
                <h2>What are you looking for?</h2>
                <div class="choice-section">
                    <div class="choice-card" onclick="chooseDevice('Laptop')">
                        <h2>Laptop</h2>
                        <p>Portable, lightweight, and perfect for on-the-go use.</p>
                    </div>
                    <div class="choice-card" onclick="chooseDevice('Desktop')">
                        <h2>Desktop</h2>
                        <p>Powerful, upgradable, and ideal for home or office setups.</p>
                    </div>
                </div>
            `;
        }
    } else {
        // no history state — show top-level
        const mainTitle = document.getElementById('main-title');
        const mainSubtitle = document.getElementById('main-subtitle');
        const mainContent = document.getElementById('main-content');
        mainTitle.textContent = 'Choose Your Device';
        mainSubtitle.textContent = 'Find the perfect device for your needs';
        mainContent.innerHTML = `
            <h2>What are you looking for?</h2>
            <div class="choice-section">
                <div class="choice-card" onclick="chooseDevice('Laptop')">
                    <h2>Laptop</h2>
                    <p>Portable, lightweight, and perfect for on-the-go use.</p>
                </div>
                <div class="choice-card" onclick="chooseDevice('Desktop')">
                    <h2>Desktop</h2>
                    <p>Powerful, upgradable, and ideal for home or office setups.</p>
                </div>
            </div>
        `;
    }
};