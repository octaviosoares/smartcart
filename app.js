// ==========================================================================
// DATA CONFIGURATION & INITIAL STATE
// ==========================================================================

const CATEGORIES = {
    hortifruti: { name: "Hortifrúti", emoji: "🍏" },
    acougue: { name: "Açougue & Peixaria", emoji: "🥩" },
    laticinios: { name: "Laticínios & Frios", emoji: "🥛" },
    padaria: { name: "Padaria", emoji: "🍞" },
    mercearia: { name: "Mercearia", emoji: "🥫" },
    congelados: { name: "Congelados", emoji: "❄️" },
    bebidas: { name: "Bebidas", emoji: "🥤" },
    limpeza: { name: "Limpeza", emoji: "🧼" },
    higiene: { name: "Higiene & Beleza", emoji: "🧴" },
    outros: { name: "Outros", emoji: "📦" }
};

// Default ordering of aisles
const DEFAULT_CATEGORIES_ORDER = [
    'hortifruti',
    'padaria',
    'laticinios',
    'acougue',
    'mercearia',
    'congelados',
    'bebidas',
    'limpeza',
    'higiene',
    'outros'
];

// Comprehensive keyword dictionary for smart categorization in Portuguese
const categoryKeywords = {
    hortifruti: ['maçã', 'maca', 'banana', 'uva', 'tomate', 'cebola', 'alho', 'batata', 'cenoura', 'alface', 'limão', 'limao', 'laranja', 'abacaxi', 'morango', 'brócolis', 'brocolis', 'repolho', 'pimentão', 'pimentao', 'abobrinha', 'berinjela', 'cheiro verde', 'salsa', 'coentro', 'rúcula', 'rucula', 'fruta', 'legume', 'verdura', 'couve', 'mamão', 'mamao', 'melancia', 'melão', 'melao', 'abacate', 'tangerina', 'mexerica', 'pera', 'pêra', 'pêssego', 'pessego', 'manga', 'maracujá', 'maracuja', 'kiwi', 'chuchu', 'abóbora', 'abobora', 'espinafre', 'acelga', 'vagem', 'gengibre', 'mandioca', 'aipim', 'macaxeira', 'repolho', 'rabanete', 'cebolinha', 'salsinha', 'hortelã', 'manjericão'],
    acougue: ['carne', 'frango', 'porco', 'peixe', 'bife', 'filé', 'file', 'alcatra', 'maminha', 'costela', 'bacon', 'linguiça', 'linguica', 'salsicha', 'salmão', 'salmao', 'tilápia', 'tilapia', 'camarão', 'camarao', 'sushi', 'carne moída', 'carne moida', 'sobrecoxa', 'asa', 'peito', 'costelinha', 'picanha', 'contra filé', 'contra file', 'chuleta', 'lombo', 'pernil', 'hambúrguer artesanal', 'bacalhau', 'atum', 'sardinha fresca', 'paleta', 'cupim', 'coxão mole', 'coxao mole', 'coxão duro', 'coxao duro', 'lagarto', 'patinho', 'coração', 'coracao', 'moela', 'pescada', 'merluza'],
    laticinios: ['leite', 'queijo', 'iogurte', 'manteiga', 'requeijão', 'requeijao', 'creme de leite', 'leite condensado', 'ricota', 'mussarela', 'mozarela', 'margarina', 'yakult', 'danone', 'coalhada', 'nata', 'provolone', 'parmesão', 'parmesao', 'gorgonzola', 'cheddar', 'cream cheese', 'danoninho', 'leite fermentado', 'queijo prato', 'queijo minas', 'muçarela', 'requeijao cremoso', 'presunto', 'peito de peru', 'mortadela', 'salame', 'salaminho', 'apresuntado', 'blanquet'],
    padaria: ['pão', 'pao', 'baguete', 'croissant', 'bolo', 'torta', 'bisnaga', 'sonho', 'broa', 'bisnaguinha', 'pão de forma', 'pao de forma', 'pão francês', 'pao frances', 'donut', 'rosquinha', 'pão de ló', 'cookie', 'pão de mel', 'brioche', 'salgado', 'empada', 'esfiha', 'pastel'],
    mercearia: ['arroz', 'feijão', 'feijao', 'macarrão', 'macarrao', 'óleo', 'oleo', 'azeite', 'sal', 'açúcar', 'acucar', 'café', 'cafe', 'farinha', 'milho', 'ervilha', 'molho', 'extrato de tomate', 'maionese', 'ketchup', 'mostarda', 'vinagre', 'biscoito', 'bolacha', 'chocolate', 'pipoca', 'cereal', 'aveia', 'lentilha', 'grão de bico', 'grao de bico', 'massa', 'miojo', 'fermento', 'gelatina', 'creme de avelã', 'nutella', 'mel', 'adoçante', 'adocante', 'trigo', 'fubá', 'fuba', 'polvilho', 'canela', 'orégano', 'oregano', 'tempero', 'caldo', 'azeitona', 'palmito', 'sardinha em lata', 'atum em lata', 'achocolatado', 'nescau', 'toddy', 'granola', 'goiabada', 'doce de leite', 'creme de amendoim', 'amendoim', 'castanha', 'nozes', 'erva doce', 'pimenta', 'shoyu', 'sushi arroz', 'nori', 'molho de soja', 'conserva', 'champignon', 'cogumelo', 'farinha de trigo', 'farinha de mandioca'],
    congelados: ['pizza', 'hambúrguer', 'hamburguer', 'batata frita', 'sorvete', 'pão de queijo', 'pao de queijo', 'nuggets', 'lasanha', 'lasnha', 'açaí', 'acai', 'picolé', 'picole', 'salgadinho congelado', 'comida congelada', 'polpa de fruta', 'waffle', 'frango congelado', 'vegetais congelados'],
    bebidas: ['refrigerante', 'coca', 'suco', 'cerveja', 'vinho', 'água', 'agua', 'tônica', 'tonica', 'energético', 'energetico', 'chá', 'cha', 'vodka', 'gin', 'whisky', 'rum', 'cachaça', 'cachaca', 'espumante', 'champagne', 'gatorade', 'isotônico', 'isotonico', 'refri', 'pepsi', 'fanta', 'guaraná', 'guarana', 'cerveja artesanal', 'champanhe', 'licor', 'tequila', 'tônica', 'suco de uva', 'suco de laranja', 'néctar', 'nectar'],
    limpeza: ['detergente', 'sabão', 'sabao', 'amaciante', 'desinfetante', 'água sanitária', 'agua sanitaria', 'álcool', 'alcool', 'esponja', 'rodo', 'vassoura', 'saco de lixo', 'cloro', 'lustra móveis', 'lustra moveis', 'sabão em pó', 'sabao em po', 'sabão líquido', 'sabao liquido', 'inseticida', 'desentupidor', 'multiuso', 'veja', 'pano', 'lustra-moveis', 'desengordurante', 'limpa vidros', 'saponáceo', 'saponaceo', 'pedra sanitária', 'pedra sanitaria', 'lysoform', 'palha de aço', 'bombril'],
    higiene: ['sabonete', 'xampu', 'shampoo', 'condicionador', 'pasta de dente', 'escova de dente', 'desodorante', 'papel higiênico', 'papel higienico', 'algodão', 'algodao', 'fio dental', 'absorvente', 'hidratante', 'barbeador', 'gilete', 'lâmina', 'lamina', 'creme de barbear', 'cotonete', 'hastes flexíveis', 'protetor solar', 'repelente', 'lenço umedecido', 'lenco umedecido', 'creme dental', 'enxaguante bucal', 'fio dental', 'sabonete líquido', 'sabonete liquido', 'gel de cabelo', 'hidratante corporal', 'maquiagem', 'esmalte', 'fralda', 'perfume', 'colônia', 'colonia']
};

// State Variables loaded from LocalStorage
let listItems = JSON.parse(localStorage.getItem('smartcart_items')) || [];
let budgetLimit = parseFloat(localStorage.getItem('smartcart_budget')) || 0;
let categoriesOrder = JSON.parse(localStorage.getItem('smartcart_order')) || DEFAULT_CATEGORIES_ORDER;

// Load theme immediately to prevent FOUC (Flash of Unstyled Content)
let currentTheme = localStorage.getItem('smartcart_theme') || 'dark';
if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
}

// ==========================================================================
// INITIALIZATION
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initDOM();
    setupEventListeners();
    initSpeechRecognition();
    updateThemeIcon(document.body.classList.contains('light-theme'));
    renderApp();
});

// Cache DOM elements
let elements = {};
function initDOM() {
    elements = {
        budgetLimit: document.getElementById('budget-limit'),
        budgetProgressFill: document.getElementById('budget-progress-fill'),
        budgetPercent: document.getElementById('budget-percent'),
        budgetRemaining: document.getElementById('budget-remaining'),
        totalSpent: document.getElementById('total-spent'),
        totalProjected: document.getElementById('total-projected'),
        smartInput: document.getElementById('smart-input'),
        voiceBtn: document.getElementById('voice-btn'),
        addSmartBtn: document.getElementById('add-smart-btn'),
        voiceStatus: document.getElementById('voice-status'),
        aisleList: document.getElementById('aisle-list'),
        aislesCount: document.getElementById('aisles-count'),
        itemsCount: document.getElementById('items-count'),
        checkedCount: document.getElementById('checked-count'),
        clearListBtn: document.getElementById('clear-list-btn'),
        emptyState: document.getElementById('empty-state'),
        listCategoriesContainer: document.getElementById('list-categories-container'),
        themeToggle: document.getElementById('theme-toggle')
    };

    // Set initial values in DOM
    if (budgetLimit > 0) {
        elements.budgetLimit.value = budgetLimit.toFixed(2);
    }
}

// ==========================================================================
// SMART PARSER LOGIC (NLP SIMPLES)
// ==========================================================================

function parseSmartInput(text) {
    // Replace " e " (Portuguese "and") with commas for simpler segment splitting
    let cleanText = text.replace(/\s+e\s+/gi, ', ');
    // Split by commas, semicolons or newlines
    let segments = cleanText.split(/[,;\n]+/);
    let itemsToAdd = [];

    // Portuguese written numbers mapping
    const writtenNumbers = {
        'um': 1, 'uma': 1, 'dois': 2, 'duas': 2, 'três': 3, 'tres': 3,
        'quatro': 4, 'cinco': 5, 'seis': 6, 'sete': 7, 'oito': 8, 'nove': 9, 'dez': 10
    };

    // Regex to match:
    // Group 1: Number (integer or decimal like 1.5 or 1,5)
    // Group 2: Measurement unit (litro, kg, g, caixa, pacote, etc.)
    // Group 3: Optional preposition "de"
    // Group 4: Item Name
    const regex = /^(\d+(?:[\.,]\d+)?)\s*(litros?|litro|l|kgs?|kg|g|gramas?|unidades?|un|pcts?|pct|pacotes?|pacote|garrafas?|garrafa|latas?|lata|cx|caixas?|caixa|unids?|unidade)?\s*(?:de\s+)?(.+)$/i;

    segments.forEach(segment => {
        segment = segment.trim();
        if (!segment) return;

        let quantity = 1;
        let unit = '';
        let itemName = segment;

        const match = segment.match(regex);

        if (match) {
            quantity = parseFloat(match[1].replace(',', '.'));
            unit = match[2] ? match[2].trim() : '';
            itemName = match[3].trim();
        } else {
            // Check if it starts with a written number word (e.g. "duas caixas de leite")
            const words = segment.split(/\s+/);
            const firstWord = words[0].toLowerCase();
            
            if (writtenNumbers[firstWord]) {
                quantity = writtenNumbers[firstWord];
                const secondWord = words[1] ? words[1].toLowerCase() : '';
                
                // Common units to match after a written word
                const units = [
                    'litro', 'litros', 'l', 'kg', 'kgs', 'g', 'gramas', 
                    'unidade', 'unidades', 'un', 'pct', 'pacote', 'pacotes', 
                    'garrafa', 'garrafas', 'lata', 'latas', 'caixa', 'caixas', 'cx'
                ];
                
                if (units.includes(secondWord)) {
                    unit = words[1];
                    itemName = words.slice(2).join(' ');
                } else {
                    itemName = words.slice(1).join(' ');
                }
                
                // Strip leading "de" if present (e.g. "duas de leite" -> "leite")
                if (itemName.toLowerCase().startsWith('de ')) {
                    itemName = itemName.substring(3).trim();
                }
            }
        }

        // Clean up item name and capitalize first letter
        itemName = itemName.trim().charAt(0).toUpperCase() + itemName.trim().slice(1);

        itemsToAdd.push({
            name: itemName,
            quantity: quantity,
            unit: unit || 'un'
        });
    });

    return itemsToAdd;
}

// Categorization helper based on keywords dictionary
function getCategoryForItem(itemName) {
    const lowerName = itemName.toLowerCase();
    
    // Split the item name into words, removing punctuation (handling unicode accents properly)
    const words = lowerName.split(/[^\p{L}\d]+/u).filter(w => w);
    
    for (const [categoryKey, keywords] of Object.entries(categoryKeywords)) {
        for (const keyword of keywords) {
            const lowerKeyword = keyword.toLowerCase();
            
            // If the keyword contains multiple words (e.g. "creme de leite", "peito de peru")
            if (lowerKeyword.includes(' ')) {
                // Check if the item name contains the full multi-word phrase
                if (lowerName.includes(lowerKeyword)) {
                    return categoryKey;
                }
            } else {
                // For single-word keywords, check if it matches any word exactly
                if (words.includes(lowerKeyword)) {
                    return categoryKey;
                }
            }
        }
    }
    
    return 'outros';
}

// ==========================================================================
// CORE APP ACTIONS & STATE MUTATIONS
// ==========================================================================

function addSmartItems() {
    const text = elements.smartInput.value.trim();
    if (!text) return;

    const parsedItems = parseSmartInput(text);
    
    parsedItems.forEach(parsed => {
        const category = getCategoryForItem(parsed.name);
        
        // Add to items list
        listItems.push({
            id: 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            name: parsed.name,
            quantity: parsed.quantity,
            unit: parsed.unit,
            price: 0,
            category: category,
            checked: false
        });
    });

    elements.smartInput.value = '';
    saveData();
    renderApp();
}

function updateItemChecked(itemId, isChecked) {
    const item = listItems.find(i => i.id === itemId);
    if (item) {
        item.checked = isChecked;
        saveData();
        renderApp();
    }
}

function updateItemPrice(itemId, priceValue) {
    const item = listItems.find(i => i.id === itemId);
    if (item) {
        // Handle empty or invalid price
        const parsedPrice = parseFloat(priceValue.replace(',', '.')) || 0;
        item.price = Math.max(0, parsedPrice);
        saveData();
        updateBudgetDashboard();
    }
}

function deleteItem(itemId) {
    listItems = listItems.filter(i => i.id !== itemId);
    saveData();
    renderApp();
}

function clearList() {
    if (confirm('Tem certeza de que deseja esvaziar sua lista de compras?')) {
        listItems = [];
        saveData();
        renderApp();
    }
}

function reorderCategory(categoryKey, direction) {
    const index = categoriesOrder.indexOf(categoryKey);
    if (index === -1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= categoriesOrder.length) return;

    // Swap elements in place
    const temp = categoriesOrder[index];
    categoriesOrder[index] = categoriesOrder[targetIndex];
    categoriesOrder[targetIndex] = temp;

    saveData();
    renderAisleList();
    renderShoppingList();
}

function updateBudgetLimit() {
    const val = parseFloat(elements.budgetLimit.value);
    budgetLimit = isNaN(val) ? 0 : val;
    saveData();
    updateBudgetDashboard();
}

// Persist state to localstorage
function saveData() {
    localStorage.setItem('smartcart_items', JSON.stringify(listItems));
    localStorage.setItem('smartcart_budget', budgetLimit.toString());
    localStorage.setItem('smartcart_order', JSON.stringify(categoriesOrder));
}

// ==========================================================================
// RENDER & UI PRESENTATION LOGIC
// ==========================================================================

function renderApp() {
    renderShoppingList();
    renderAisleList();
    updateBudgetDashboard();
}

function updateBudgetDashboard() {
    // 1. Calculations
    let spentTotal = 0;
    let projectedTotal = 0;

    listItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        projectedTotal += itemTotal;
        if (item.checked) {
            spentTotal += itemTotal;
        }
    });

    // Update totals in DOM
    elements.totalSpent.textContent = `R$ ${spentTotal.toFixed(2).replace('.', ',')}`;
    elements.totalProjected.textContent = `R$ ${projectedTotal.toFixed(2).replace('.', ',')}`;

    // 2. Budget visual progress & bar
    if (budgetLimit <= 0) {
        // No budget set
        elements.budgetProgressFill.style.width = '0%';
        elements.budgetProgressFill.style.background = 'var(--gradient-emerald)';
        elements.budgetPercent.textContent = '0%';
        elements.budgetPercent.className = 'text-emerald';
        elements.budgetRemaining.textContent = 'Sem limite definido';
        elements.budgetRemaining.className = '';
        return;
    }

    const percentUsed = Math.min(100, Math.round((projectedTotal / budgetLimit) * 100));
    elements.budgetProgressFill.style.width = `${percentUsed}%`;
    elements.budgetPercent.textContent = `${percentUsed}%`;

    // Visual colors based on budget thresholds
    if (percentUsed < 70) {
        elements.budgetProgressFill.style.background = 'var(--gradient-emerald)';
        elements.budgetPercent.className = 'text-emerald';
        elements.totalSpent.className = 'summary-value positive';
    } else if (percentUsed < 90) {
        elements.budgetProgressFill.style.background = 'var(--gradient-amber)';
        elements.budgetPercent.className = 'text-emerald'; // keep safe green text but amber bar
        elements.totalSpent.className = 'summary-value warning';
    } else {
        elements.budgetProgressFill.style.background = 'var(--gradient-rose)';
        elements.budgetPercent.className = 'text-rose';
        elements.totalSpent.className = 'summary-value danger';
    }

    // Remaining text formatting
    const remaining = budgetLimit - projectedTotal;
    if (remaining >= 0) {
        elements.budgetRemaining.textContent = `R$ ${remaining.toFixed(2).replace('.', ',')} restantes`;
        elements.budgetRemaining.style.color = 'var(--text-secondary)';
    } else {
        const exceeded = Math.abs(remaining);
        elements.budgetRemaining.textContent = `Excedido por R$ ${exceeded.toFixed(2).replace('.', ',')}`;
        elements.budgetRemaining.style.color = 'var(--color-rose)';
    }
}

function renderAisleList() {
    // Fill the number of aisles currently shown
    elements.aislesCount.textContent = `${categoriesOrder.length} Seções`;
    elements.aisleList.innerHTML = '';

    categoriesOrder.forEach((catKey, index) => {
        const catDetails = CATEGORIES[catKey];
        if (!catDetails) return;

        const isFirst = index === 0;
        const isLast = index === categoriesOrder.length - 1;

        const aisleItem = document.createElement('div');
        aisleItem.className = 'aisle-item';
        aisleItem.innerHTML = `
            <div class="aisle-info">
                <span class="aisle-emoji">${catDetails.emoji}</span>
                <span class="aisle-name">${catDetails.name}</span>
            </div>
            <div class="aisle-actions">
                <button class="btn-arrow btn-up" data-cat="${catKey}" ${isFirst ? 'disabled' : ''}>
                    <i data-lucide="chevron-up"></i>
                </button>
                <button class="btn-arrow btn-down" data-cat="${catKey}" ${isLast ? 'disabled' : ''}>
                    <i data-lucide="chevron-down"></i>
                </button>
            </div>
        `;
        elements.aisleList.appendChild(aisleItem);
    });

    // Re-initialize dynamic Lucide icons for arrows
    lucide.createIcons();

    // Attach click events to custom reorder arrow buttons
    document.querySelectorAll('.btn-up').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const cat = e.currentTarget.getAttribute('data-cat');
            reorderCategory(cat, 'up');
        });
    });

    document.querySelectorAll('.btn-down').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const cat = e.currentTarget.getAttribute('data-cat');
            reorderCategory(cat, 'down');
        });
    });
}

function renderShoppingList() {
    // 1. Stats updates
    const totalCount = listItems.length;
    const checkedItems = listItems.filter(i => i.checked).length;
    
    elements.itemsCount.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'itens'} na lista`;
    elements.checkedCount.textContent = `${checkedItems} comprados`;

    if (totalCount === 0) {
        elements.emptyState.style.display = 'flex';
        elements.listCategoriesContainer.style.display = 'none';
        return;
    }

    elements.emptyState.style.display = 'none';
    elements.listCategoriesContainer.style.display = 'flex';
    elements.listCategoriesContainer.innerHTML = '';

    // Group items by category
    const groupedItems = {};
    categoriesOrder.forEach(catKey => {
        groupedItems[catKey] = [];
    });

    listItems.forEach(item => {
        if (groupedItems[item.category]) {
            groupedItems[item.category].push(item);
        } else {
            // Fallback for categories not in user custom list
            if (!groupedItems['outros']) groupedItems['outros'] = [];
            groupedItems['outros'].push(item);
        }
    });

    // 2. Render categories that have items inside them, following the prioritized aisle order
    categoriesOrder.forEach(catKey => {
        const items = groupedItems[catKey];
        if (!items || items.length === 0) return; // Skip empty categories

        const catDetails = CATEGORIES[catKey];
        
        // Check collapse state for this category from memory (or default to expanded)
        const isCollapsed = localStorage.getItem(`collapsed_${catKey}`) === 'true';

        const categoryGroup = document.createElement('div');
        categoryGroup.className = `category-group ${isCollapsed ? 'collapsed' : ''}`;
        categoryGroup.id = `cat-group-${catKey}`;

        // Header element
        const header = document.createElement('div');
        header.className = 'category-header';
        header.innerHTML = `
            <div class="category-title-wrapper">
                <span class="category-emoji">${catDetails.emoji}</span>
                <span class="category-name">${catDetails.name}</span>
                <span class="category-item-count">${items.length}</span>
            </div>
            <i data-lucide="chevron-down" class="category-collapse-icon"></i>
        `;

        // Toggle collapse state on click
        header.addEventListener('click', () => {
            const currentCollapsed = categoryGroup.classList.contains('collapsed');
            if (currentCollapsed) {
                categoryGroup.classList.remove('collapsed');
                localStorage.setItem(`collapsed_${catKey}`, 'false');
            } else {
                categoryGroup.classList.add('collapsed');
                localStorage.setItem(`collapsed_${catKey}`, 'true');
            }
        });

        // Items list container
        const itemsList = document.createElement('div');
        itemsList.className = 'category-items-list';

        // Render each item
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = `shopping-item ${item.checked ? 'checked' : ''}`;
            
            const displayQuantity = item.quantity;
            const displayUnit = item.unit ? ` ${item.unit}` : '';
            const priceText = item.price > 0 ? item.price.toFixed(2).replace('.', ',') : '';

            itemElement.innerHTML = `
                <label class="checkbox-container">
                    <input type="checkbox" ${item.checked ? 'checked' : ''} data-id="${item.id}">
                    <span class="checkmark"></span>
                </label>
                <div class="item-details">
                    <span class="item-name" title="${item.name}">${item.name}</span>
                    <span class="item-quantity">${displayQuantity}${displayUnit}</span>
                </div>
                <div class="item-price-wrapper">
                    <span class="price-currency">R$</span>
                    <input type="text" class="item-price-input" 
                           placeholder="0,00" 
                           value="${priceText}" 
                           data-id="${item.id}">
                </div>
                <button class="btn-delete-item" data-id="${item.id}" title="Excluir item">
                    <i data-lucide="trash-2"></i>
                </button>
            `;

            // Listeners for checkbox toggle
            const checkbox = itemElement.querySelector('input[type="checkbox"]');
            checkbox.addEventListener('change', (e) => {
                updateItemChecked(item.id, e.target.checked);
            });

            // Listeners for inline price editing
            const priceInput = itemElement.querySelector('.item-price-input');
            priceInput.addEventListener('input', (e) => {
                updateItemPrice(item.id, e.target.value);
            });
            // Auto format price on blur
            priceInput.addEventListener('blur', (e) => {
                const val = parseFloat(e.target.value.replace(',', '.')) || 0;
                e.target.value = val > 0 ? val.toFixed(2).replace('.', ',') : '';
            });

            // Listeners for item deletion
            const deleteBtn = itemElement.querySelector('.btn-delete-item');
            deleteBtn.addEventListener('click', () => {
                deleteItem(item.id);
            });

            itemsList.appendChild(itemElement);
        });

        categoryGroup.appendChild(header);
        categoryGroup.appendChild(itemsList);
        elements.listCategoriesContainer.appendChild(categoryGroup);
    });

    // Re-render Lucide icons inside list elements
    lucide.createIcons();
}

// ==========================================================================
// SPEECH RECOGNITION (WEB SPEECH API)
// ==========================================================================

let recognition;
function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        console.warn('Reconhecimento de voz não suportado neste navegador.');
        elements.voiceBtn.style.display = 'none'; // hide microphone if browser doesn't support it
        return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        elements.voiceBtn.classList.add('recording');
        elements.voiceStatus.classList.add('active');
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
            // Append transcribed text to the input field
            const currentValue = elements.smartInput.value.trim();
            elements.smartInput.value = currentValue ? `${currentValue}, ${transcript}` : transcript;
        }
    };

    recognition.onerror = (event) => {
        console.error('Erro no reconhecimento de voz:', event.error);
        alert('Erro ao tentar ouvir o áudio. Por favor, tente digitar ou confira as permissões do microfone.');
        stopRecording();
    };

    recognition.onend = () => {
        stopRecording();
    };
}

function toggleVoiceRecognition() {
    if (!recognition) return;

    if (elements.voiceBtn.classList.contains('recording')) {
        recognition.stop();
    } else {
        try {
            recognition.start();
        } catch (e) {
            console.error('Erro ao iniciar reconhecimento:', e);
        }
    }
}

function stopRecording() {
    elements.voiceBtn.classList.remove('recording');
    elements.voiceStatus.classList.remove('active');
}

// ==========================================================================
// EVENT LISTENERS BINDING
// ==========================================================================

function setupEventListeners() {
    // Add item buttons
    elements.addSmartBtn.addEventListener('click', addSmartItems);
    elements.smartInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            addSmartItems();
        }
    });

    // Voice button
    elements.voiceBtn.addEventListener('click', toggleVoiceRecognition);

    // Clear list
    elements.clearListBtn.addEventListener('click', clearList);

    // Budget input changes
    elements.budgetLimit.addEventListener('input', updateBudgetLimit);

    // Theme toggle button
    if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', toggleTheme);
    }
}

// ==========================================================================
// THEME SWITCHER LOGIC (DARK / LIGHT)
// ==========================================================================

function toggleTheme() {
    const isLight = document.body.classList.toggle('light-theme');
    const newTheme = isLight ? 'light' : 'dark';
    localStorage.setItem('smartcart_theme', newTheme);
    updateThemeIcon(isLight);
}

function updateThemeIcon(isLight) {
    if (!elements.themeToggle) return;
    
    if (isLight) {
        elements.themeToggle.innerHTML = '<i data-lucide="moon"></i>';
        elements.themeToggle.title = 'Mudar para Tema Escuro';
    } else {
        elements.themeToggle.innerHTML = '<i data-lucide="sun"></i>';
        elements.themeToggle.title = 'Mudar para Tema Claro';
    }
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// ==========================================================================
// PWA SERVICE WORKER REGISTRATION
// ==========================================================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('[SmartCart] Service Worker registrado com sucesso!', reg.scope))
            .catch(err => console.error('[SmartCart] Erro ao registrar Service Worker:', err));
    });
}
