/* Simple data store (in real app this would be a backend) */
const sampleProducts = [
    {
        id: "oud-royale",
        name: "Oud Royale",
        category: "oud",
        gender: "unisex",
        notes: {top:"Saffron", heart:"Oud", base:"Amber"},
        lasting: 8,
        sizes: [{ml:30, price:3500, stock:10},{ml:50, price:6000, stock:5}],
        img: "./assets/oud-royale.jpg",
        discount: 0,
        featured:"best"
    },
    {
        id: "musk-al-tahara",
        name: "Musk Al Tahara",
        category: "attar",
        gender: "unisex",
        notes: {top:"Musk", heart:"Agarwood", base:"Vanilla"},
        lasting: 6,
        sizes: [{ml:30, price:2800, stock:12}],
        img: "./assets/musk-al-tahara.jpg",
        discount: 10,
        featured:"new"
    },
    {
        id: "aqua-fresh",
        name: "Aqua Fresh",
        category: "men",
        gender: "male",
        notes: {top:"Citrus", heart:"Marine", base:"Musk"},
        lasting: 5,
        sizes: [{ml:30, price:2500, stock:15},{ml:100, price:8000, stock:3}],
        img: "./assets/aqua-fresh.jpg",
        discount: 0,
        featured:"sale"
    },
    {
        id: "rose-noir",
        name: "Rose Noir",
        category: "women",
        gender: "female",
        notes: {top:"Bergamot", heart:"Rose", base:"Patchouli"},
        lasting: 7,
        sizes: [{ml:30, price:3000, stock:8},{ml:50, price:5500, stock:4}],
        img: "./assets/rose-noir.jpg",
        discount: 15,
        featured:"best"
    },
    {
        id: "amber-gold",
        name: "Amber Gold",
        category: "men",
        gender: "male",
        notes: {top:"Spice", heart:"Amber", base:"Sandalwood"},
        lasting: 9,
        sizes: [{ml:50, price:6500, stock:6}],
        img: "./assets/amber-gold.jpg",
        discount: 0,
        featured:"new"
    },
    {
        id: "citrus-blast",
        name: "Citrus Blast",
        category: "women",
        gender: "female",
        notes: {top:"Lemon", heart:"Orange Blossom", base:"Musk"},
        lasting: 4,
        sizes: [{ml:30, price:2400, stock:20}],
        img: "./assets/citrus-blast.jpg",
        discount: 5,
        featured:"sale"
    }
];

/* Init localStorage */
if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(sampleProducts));
}
if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
}
if (!localStorage.getItem('orders')) {
    localStorage.setItem('orders', JSON.stringify([]));
}

/* Utility */
function $(sel){return document.querySelector(sel);}
function $$(sel){return Array.from(document.querySelectorAll(sel));}

/* Render product cards for home sections */
function renderHomeSections(){
    const products = JSON.parse(localStorage.getItem('products'));
    const sections = {
        bestSellers: products.filter(p=>p.featured==="best"),
        newArrivals: products.filter(p=>p.featured==="new"),
        onSale: products.filter(p=>p.featured==="sale")
    };
    Object.entries(sections).forEach(([id,list])=>{
        const container = $(`#${id}`);
        if (!container) return;
        container.innerHTML = list.map(p=>productCardHTML(p)).join('');
    });
}

/* Card HTML */
function productCardHTML(p){
    const price = p.discount? 
        `<span class="price">₹${(p.sizes[0].price*(100-p.discount)/100).toFixed(0)}</span> <span class="old-price">₹${p.sizes[0].price}</span>` :
        `<span class="price">₹${p.sizes[0].price}</span>`;
    const badge = p.discount? `<div class="badge">${p.discount}% OFF</div>` : '';
    return `
    <div class="product-card" data-id="${p.id}">
        ${badge}
        <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}"></a>
        <div class="product-info">
            <h3>${p.name}</h3>
            ${price}
            <button class="btn-primary add-to-cart" aria-label="Add ${p.name} to cart">Add to Cart</button>
        </div>
    </div>`;
}

/* Add to cart handler */
function addToCart(productId){
    const cart = JSON.parse(localStorage.getItem('cart'));
    const prod = JSON.parse(localStorage.getItem('products')).find(p=>p.id===productId);
    if (!prod) return;
    const size = prod.sizes[0]; // default first size
    const existing = cart.find(i=>i.id===productId && i.ml===size.ml);
    if (existing){
        existing.qty+=1;
    } else {
        cart.push({id:productId, name:prod.name, img:prod.img, ml:size.ml, price:size.price, qty:1});
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
}

/* Search modal */
function initSearch(){
    const modal = $('#searchModal');
    $('#searchBtn').addEventListener('click',()=>modal.classList.remove('hidden'));
    $('#closeSearch').addEventListener('click',()=>modal.classList.add('hidden'));
    $('#searchInput').addEventListener('input', e=>{
        const term = e.target.value.toLowerCase();
        const products = JSON.parse(localStorage.getItem('products'));
        const matches = products.filter(p=>p.name.toLowerCase().includes(term));
        const list = $('#searchResults');
        list.innerHTML = matches.map(p=>`<li><a href="product.html?id=${p.id}">${p.name}</a></li>`).join('');
    });
}

/* Page specific init */
document.addEventListener('DOMContentLoaded',()=>{
    if (location.pathname.endsWith('index.html') || location.pathname==='/'){
        renderHomeSections();
    }
    initSearch();
    // delegate add-to-cart clicks
    document.body.addEventListener('click', e=>{
        if (e.target.matches('.add-to-cart')){
            const card = e.target.closest('.product-card');
            addToCart(card.dataset.id);
        }
    });
});
</script>