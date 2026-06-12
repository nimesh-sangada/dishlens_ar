const dishes = [
  {
    id: 'butter-paneer',
    name: 'Butter Paneer Masala',
    category: 'main',
    price: 280,
    description: 'Creamy tomato gravy with soft paneer cubes and mild Indian spices.',
    model: 'assets/models/butter-paneer.glb',
    portion: 'Serves 1–2',
    spice: 'Medium',
    calories: 520,
    prep: '18 min',
    ingredients: ['Paneer', 'Tomato', 'Cream', 'Butter', 'Cashew', 'Spices'],
    allergens: ['Dairy', 'Nuts'],
    tags: ['Vegetarian', 'Bestseller'],
    bestWith: ['Butter Naan', 'Jeera Rice', 'Mint Mojito']
  },
  {
    id: 'biryani',
    name: 'Royal Veg Biryani',
    category: 'rice',
    price: 240,
    description: 'Layered basmati rice cooked with vegetables, saffron aroma, and biryani masala.',
    model: 'assets/models/veg-biryani.glb',
    portion: 'Serves 1',
    spice: 'High',
    calories: 610,
    prep: '22 min',
    ingredients: ['Basmati rice', 'Vegetables', 'Curd', 'Mint', 'Fried onion', 'Spices'],
    allergens: ['Dairy'],
    tags: ['Vegetarian', 'Spicy'],
    bestWith: ['Raita', 'Masala Chaas', 'Papad']
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka Skewers',
    category: 'starter',
    price: 220,
    description: 'Smoky grilled paneer skewers with capsicum, onion, and mint chutney.',
    model: 'assets/models/paneer-tikka.glb',
    portion: '6 pieces',
    spice: 'Medium',
    calories: 430,
    prep: '15 min',
    ingredients: ['Paneer', 'Curd', 'Capsicum', 'Onion', 'Tandoori masala'],
    allergens: ['Dairy'],
    tags: ['Vegetarian', 'Starter'],
    bestWith: ['Mint Chutney', 'Lemon Soda', 'Garlic Naan']
  },
  {
    id: 'alfredo-pasta',
    name: 'Creamy Alfredo Pasta',
    category: 'main',
    price: 260,
    description: 'Penne pasta tossed in creamy white sauce with herbs and parmesan-style cheese.',
    model: 'assets/models/alfredo-pasta.glb',
    portion: 'Serves 1',
    spice: 'Low',
    calories: 690,
    prep: '16 min',
    ingredients: ['Pasta', 'Cream', 'Cheese', 'Garlic', 'Mixed herbs'],
    allergens: ['Dairy', 'Gluten'],
    tags: ['Vegetarian', 'Kids friendly'],
    bestWith: ['Garlic Bread', 'Iced Tea', 'French Fries']
  },
  {
    id: 'gulab-jamun',
    name: 'Mini Gulab Jamun',
    category: 'dessert',
    price: 120,
    description: 'Warm mini gulab jamuns served with saffron syrup and a light garnish.',
    model: 'assets/models/gulab-jamun.glb',
    portion: '3 pieces',
    spice: 'No spice',
    calories: 310,
    prep: '8 min',
    ingredients: ['Milk solids', 'Sugar syrup', 'Cardamom', 'Saffron'],
    allergens: ['Dairy', 'Gluten'],
    tags: ['Dessert', 'Sweet'],
    bestWith: ['Vanilla Ice Cream', 'Masala Tea']
  },
  {
    id: 'jain-thali',
    name: 'Jain Mini Thali',
    category: 'main',
    price: 320,
    description: 'A balanced no onion, no garlic thali with sabzi, dal, roti, rice, and sweet.',
    model: 'assets/models/jain-thali.glb',
    portion: 'Serves 1',
    spice: 'Medium',
    calories: 760,
    prep: '20 min',
    ingredients: ['Seasonal vegetables', 'Dal', 'Rice', 'Roti', 'Sweet'],
    allergens: ['Dairy', 'Gluten'],
    tags: ['Jain', 'Vegetarian'],
    bestWith: ['Chaas', 'Roasted Papad']
  }
];

const preferenceOptions = ['Dairy', 'Nuts', 'Gluten', 'Low spice', 'Jain', 'Vegan'];
let activePreferences = new Set();
let selectedDish = dishes[0];
let cart = [];
let compareDish = dishes[1];

const menuEl = document.getElementById('menu');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const profilePanel = document.getElementById('profilePanel');
const profileChips = document.getElementById('profileChips');
const openProfileBtn = document.getElementById('openProfileBtn');
const dishDialog = document.getElementById('dishDialog');
const compareDialog = document.getElementById('compareDialog');
const closeDialogBtn = document.getElementById('closeDialogBtn');
const closeCompareBtn = document.getElementById('closeCompareBtn');
const addToCartBtn = document.getElementById('addToCartBtn');
const compareBtn = document.getElementById('compareBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const cartPanel = document.getElementById('cartPanel');
const cartSummary = document.getElementById('cartSummary');

function formatPrice(price) {
  return `₹${price}`;
}

function checkWarning(dish) {
  const conflicts = [];

  activePreferences.forEach((preference) => {
    if (dish.allergens.includes(preference)) conflicts.push(`Contains ${preference}`);
    if (preference === 'Low spice' && ['Medium', 'High'].includes(dish.spice)) conflicts.push(`Spice level is ${dish.spice}`);
    if (preference === 'Jain' && !dish.tags.includes('Jain')) conflicts.push('Not marked as Jain');
    if (preference === 'Vegan' && (dish.allergens.includes('Dairy') || !dish.tags.includes('Vegan'))) conflicts.push('Not marked as vegan');
  });

  return conflicts;
}

function createDishCard(dish) {
  const conflicts = checkWarning(dish);
  const card = document.createElement('article');
  card.className = 'dish-card';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Open ${dish.name} preview`);
  card.innerHTML = `
    <div class="dish-preview">
      <model-viewer src="${dish.model}" camera-controls auto-rotate shadow-intensity="1" exposure="1.05" alt="3D preview of ${dish.name}"></model-viewer>
    </div>
    <div class="dish-card-body">
      <div class="dish-meta">
        <span class="meta-pill">${dish.category}</span>
        <span class="meta-pill">${dish.spice}</span>
        <span class="meta-pill">${dish.portion}</span>
      </div>
      <h3>${dish.name}</h3>
      <p>${dish.description}</p>
      <div class="price-row">
        <span class="price">${formatPrice(dish.price)}</span>
        <span class="${conflicts.length ? 'warn-tag' : 'safe-tag'}">${conflicts.length ? 'Check warning' : 'Looks safe'}</span>
      </div>
    </div>
  `;
  card.addEventListener('click', () => openDish(dish));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') openDish(dish);
  });
  return card;
}

function renderMenu() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = dishes.filter((dish) => {
    const matchesCategory = category === 'all' || dish.category === category;
    const searchable = `${dish.name} ${dish.category} ${dish.description} ${dish.ingredients.join(' ')} ${dish.tags.join(' ')}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  menuEl.innerHTML = '';

  if (!filtered.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'No dishes found. Try another search or category.';
    menuEl.appendChild(empty);
    return;
  }

  filtered.forEach((dish) => menuEl.appendChild(createDishCard(dish)));
}

function renderProfileChips() {
  profileChips.innerHTML = '';
  preferenceOptions.forEach((option) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `chip ${activePreferences.has(option) ? 'active' : ''}`;
    chip.textContent = option;
    chip.addEventListener('click', () => {
      if (activePreferences.has(option)) activePreferences.delete(option);
      else activePreferences.add(option);
      renderProfileChips();
      renderMenu();
      if (dishDialog.open) updateWarningBox(selectedDish);
    });
    profileChips.appendChild(chip);
  });
}

function updateWarningBox(dish) {
  const warningBox = document.getElementById('warningBox');
  const conflicts = checkWarning(dish);

  if (!activePreferences.size) {
    warningBox.className = 'warning-box safe';
    warningBox.innerHTML = `<strong>No allergy profile selected</strong><span>Select your profile from the top section for personalized safety checks.</span>`;
    return;
  }

  if (!conflicts.length) {
    warningBox.className = 'warning-box safe';
    warningBox.innerHTML = `<strong>Looks suitable for your selected profile</strong><span>Still confirm with restaurant staff for cross-contamination risk.</span>`;
    return;
  }

  warningBox.className = 'warning-box danger';
  warningBox.innerHTML = `<strong>Warning for your profile</strong><span>${conflicts.join(' • ')}. Please confirm before ordering.</span>`;
}

function openDish(dish) {
  selectedDish = dish;
  compareDish = dishes.find((item) => item.id !== dish.id && item.category === dish.category) || dishes.find((item) => item.id !== dish.id) || dishes[0];

  document.getElementById('dishModel').src = dish.model;
  document.getElementById('dishModel').alt = `3D preview of ${dish.name}`;
  document.getElementById('dishCategory').textContent = dish.category;
  document.getElementById('dishTitle').textContent = dish.name;
  document.getElementById('dishDescription').textContent = dish.description;
  document.getElementById('dishIngredients').textContent = dish.ingredients.join(', ');

  const stats = [
    ['Price', formatPrice(dish.price)],
    ['Portion', dish.portion],
    ['Spice level', dish.spice],
    ['Calories', `${dish.calories} kcal approx.`],
    ['Prep time', dish.prep],
    ['Allergens', dish.allergens.join(', ') || 'None marked']
  ];

  document.getElementById('dishStats').innerHTML = stats.map(([label, value]) => `
    <div class="stat-card"><span>${label}</span><strong>${value}</strong></div>
  `).join('');

  document.getElementById('pairingList').innerHTML = dish.bestWith.map((item) => `<span>${item}</span>`).join('');
  updateWarningBox(dish);

  if (typeof dishDialog.showModal === 'function') dishDialog.showModal();
  else dishDialog.setAttribute('open', '');
}

function renderCart() {
  if (!cart.length) {
    cartPanel.hidden = true;
    cartSummary.textContent = 'No items added yet.';
    return;
  }
  cartPanel.hidden = false;
  const total = cart.reduce((sum, dish) => sum + dish.price, 0);
  cartSummary.textContent = `${cart.length} item${cart.length > 1 ? 's' : ''}: ${cart.map((dish) => dish.name).join(', ')} • Total ${formatPrice(total)}`;
}

function renderCompare() {
  const compareRows = [
    ['Price', formatPrice(selectedDish.price), formatPrice(compareDish.price)],
    ['Portion', selectedDish.portion, compareDish.portion],
    ['Spice', selectedDish.spice, compareDish.spice],
    ['Calories', `${selectedDish.calories} kcal`, `${compareDish.calories} kcal`],
    ['Prep time', selectedDish.prep, compareDish.prep],
    ['Allergens', selectedDish.allergens.join(', '), compareDish.allergens.join(', ')]
  ];

  document.getElementById('compareTable').innerHTML = `
    <div class="compare-row compare-head">
      <div>Feature</div>
      <div>${selectedDish.name}</div>
      <div>${compareDish.name}</div>
    </div>
    ${compareRows.map((row) => `
      <div class="compare-row">
        <div>${row[0]}</div>
        <div>${row[1]}</div>
        <div>${row[2]}</div>
      </div>
    `).join('')}
  `;
}

openProfileBtn.addEventListener('click', () => {
  profilePanel.hidden = !profilePanel.hidden;
});

searchInput.addEventListener('input', renderMenu);
categoryFilter.addEventListener('change', renderMenu);

closeDialogBtn.addEventListener('click', () => dishDialog.close());
closeCompareBtn.addEventListener('click', () => compareDialog.close());

addToCartBtn.addEventListener('click', () => {
  cart.push(selectedDish);
  renderCart();
  addToCartBtn.textContent = 'Added ✓';
  setTimeout(() => { addToCartBtn.textContent = 'Add to table cart'; }, 1100);
});

compareBtn.addEventListener('click', () => {
  renderCompare();
  if (typeof compareDialog.showModal === 'function') compareDialog.showModal();
  else compareDialog.setAttribute('open', '');
});

clearCartBtn.addEventListener('click', () => {
  cart = [];
  renderCart();
});

renderProfileChips();
renderMenu();
renderCart();
