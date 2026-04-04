// 1. DATA ARRAY (Add as many as you want)
const catalogData = [
    {
        id: "row_1",
        title: "Summer Collection",
        products: [
            { img: "https://i.supaimg.com/f6b811eb-511e-4182-93ac-f84ab56ea259/92e91b96-d170-495a-9132-763f1538c89b.jpg" },
            { img: "https://i.supaimg.com/f6b811eb-511e-4182-93ac-f84ab56ea259/42fd6808-8fd2-4a79-8ae5-5362fe0ab2f3.jpg" },
            { img: "https://placehold.co/400x600/f0f0f0/999?text=Item+3" }
        ]
    },
    {
        id: "row_2",
        title: "New Arrivals",
        products: [
            { img: "https://placehold.co/400x600/e8e8e8/666?text=New+1" },
            { img: "https://placehold.co/400x600/e8e8e8/666?text=New+2" }
        ]
    }
    // Add row_3, row_4, etc. here
];

// 2. GENERATE ROW CONTENT FUNCTION
function getRowHTML(row) {
    return `
        <div class="row-header">
            <span class="row-title">${row.title}</span>
            <span class="swipe-hint">Swipe →</span>
        </div>
        <div class="carousel-viewport">
            ${row.products.map(p => `<div class="product-card" style="background-image: url('${p.img}')"></div>`).join('')}
        </div>
    `;
}

// 3. HARDKILL OBSERVER
const hardkillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const rowId = entry.target.dataset.id;
        const rowData = catalogData.find(r => r.id === rowId);

        if (entry.isIntersecting) {
            // "WAKE UP": Inject HTML into the shell
            entry.target.innerHTML = getRowHTML(rowData);
            entry.target.style.opacity = "1";
        } else {
            // "HARDKILL": Wipe the HTML to save memory/battery
            entry.target.innerHTML = ""; 
            entry.target.style.opacity = "0";
        }
    });
}, {
    rootMargin: "200px 0px", // Load 200px before/after viewport for smoothness
    threshold: 0.01
});

// 4. INITIALIZE SHELLS
function initCatalog() {
    const container = document.getElementById('catalog');
    
    catalogData.forEach(row => {
        const shell = document.createElement('div');
        shell.className = 'carousel-row';
        shell.dataset.id = row.id; // Map shell to data
        container.appendChild(shell);
        
        // Start watching this shell
        hardkillObserver.observe(shell);
    });
}

initCatalog();


