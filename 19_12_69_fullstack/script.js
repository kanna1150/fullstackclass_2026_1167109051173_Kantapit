// ข้อมูลสินค้าเริ่มต้น (ตัวอย่าง)
let products = [
  { id: 1, name: 'ข้าวผัดกุ้ง', category: 'อาหาร', price: 65 },
  { id: 2, name: 'ชาไทยเย็น', category: 'เครื่องดื่ม', price: 45 },
  { id: 3, name: 'กระดาษทิชชู่', category: 'ของใช้', price: 30 }
];

let cart = [];

const productForm = document.getElementById('product-form');
const categoryFilter = document.getElementById('category-filter');
const productList = document.getElementById('product-list');
const cartItemsEl = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');

// แสดงรายการสินค้า (รองรับตัวกรองประเภทสินค้า - ข้อ 1)
function renderProducts() {
  const selectedCategory = categoryFilter.value;
  productList.innerHTML = '';

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(item => item.category === selectedCategory);

  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    // ข้อ 3: เพิ่มปุ่ม Add to cart ใน Card สินค้า
    card.innerHTML = `
      <span class="badge">${product.category}</span>
      <h3>${product.name}</h3>
      <p class="price">${product.price.toLocaleString()} บาท</p>
      <button onclick="addToCart(${product.id})">Add to cart</button>
    `;
    productList.appendChild(card);
  });
}

// ข้อ 2: รับค่าจากฟอร์ม (รวมราคา) เพื่อเพิ่มสินค้าใหม่
productForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('prod-name').value.trim();
  const category = document.getElementById('prod-category').value;
  const price = Number(document.getElementById('prod-price').value);

  const newProduct = {
    id: Date.now(),
    name,
    category,
    price
  };

  products.push(newProduct);
  productForm.reset();
  renderProducts();
});

// ทำงานเมื่อเปลี่ยนค่าตัวกรองประเภทสินค้า
categoryFilter.addEventListener('change', renderProducts);

// ข้อ 3: ฟังก์ชันเพิ่มสินค้าลงตะกร้า
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
}

// ข้อ 4: แสดงรายการใน Cart และคำนวณราคารวม
function renderCart() {
  cartItemsEl.innerHTML = '';

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} x ${item.qty} = ${(item.price * item.qty).toLocaleString()} บาท`;
    cartItemsEl.appendChild(li);
  });

  // คำนวณราคารวมทั้งหมดด้วย reduce
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  totalPriceEl.textContent = total.toLocaleString();
}

// โหลดข้อมูลครั้งแรก
renderProducts();
