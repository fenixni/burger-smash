// Модальное окно
const modal = document.getElementById('orderModal');
const openBtn = document.getElementById('openOrderBtn');
const closeBtn = document.getElementById('closeModalBtn');
const burgerCheckboxes = document.querySelectorAll('#burger1, #burger2, #burger3');
const totalSpan = document.getElementById('totalAmount');

// Функция обновления суммы
function updateTotal() {
    let total = 0;
    burgerCheckboxes.forEach(cb => {
        if (cb.checked) {
            total += parseFloat(cb.dataset.price);
        }
    });
    totalSpan.innerText = total.toFixed(2).replace('.', ',') + ' €';
}

burgerCheckboxes.forEach(cb => cb.addEventListener('change', updateTotal));
updateTotal();

// Открыть/закрыть модальное окно
function openModal() { 
    modal.style.display = 'flex'; 
}

function closeModal() { 
    modal.style.display = 'none'; 
}

if (openBtn) {
    openBtn.addEventListener('click', openModal);
} else {
    console.error('Кнопка openOrderBtn не найдена');
}

if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
}

window.addEventListener('click', (e) => { 
    if (e.target === modal) closeModal(); 
});

// Обработка отправки формы
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const vorname = document.getElementById('vorname').value;
        const nachname = document.getElementById('nachname').value;
        const strasse = document.getElementById('strasse').value;
        const hausnummer = document.getElementById('hausnummer').value;
        const plz = document.getElementById('plz').value;
        const telefon = document.getElementById('telefon').value;
        
        let selectedItems = [];
        if (document.getElementById('burger1').checked) selectedItems.push('Classic Cheeseburger (11,90€)');
        if (document.getElementById('burger2').checked) selectedItems.push('Double Smash (15,90€)');
        if (document.getElementById('burger3').checked) selectedItems.push('BBQ Bacon (14,90€)');
        
        let sauces = [];
        if (document.getElementById('sauce1').checked) sauces.push('Knoblauch-Mayo');
        if (document.getElementById('sauce2').checked) sauces.push('Smash Sauce');
        if (document.getElementById('sauce3').checked) sauces.push('Käse-Sauce');
        
        const wishes = document.getElementById('wishes').value;
        const total = totalSpan.innerText;

        let msg = `✅ NEUE BESTELLUNG:\n👤 ${vorname} ${nachname}\n📍 ${strasse} ${hausnummer}, ${plz}\n📞 ${telefon}\n🍔 Auswahl: ${selectedItems.length ? selectedItems.join(', ') : 'Kein Burger ausgewählt!'}\n🥫 Saucen: ${sauces.length ? sauces.join(', ') : 'Keine'}\n💶 ${total}\n📝 Wünsche: ${wishes || '—'}`;
        
        alert(msg);
        orderForm.reset();
        document.querySelectorAll('#burger1, #burger2, #burger3, #sauce1, #sauce2, #sauce3').forEach(cb => cb.checked = false);
        updateTotal();
        closeModal();
    });
}

// Клик по карточкам бургеров
document.querySelectorAll('.burger-card').forEach(card => {
    card.addEventListener('click', () => {
        const name = card.getAttribute('data-burger');
        const price = card.getAttribute('data-price');
        const desc = card.getAttribute('data-desc');
        alert(`🍔 ${name}\n💰 ${price} €\n📝 ${desc}\n\nMöchtest du diesen Burger bestellen? Öffne das Bestellformular oben!`);
    });
});

// Клик по соусам
document.querySelectorAll('.sauce-item').forEach(sauce => {
    sauce.addEventListener('click', () => {
        const name = sauce.getAttribute('data-sauce');
        alert(`🥫 ${name}\n\nKostenlos zu deinem Burger!\n\nÖffne das Bestellformular oben und wähle deine Saucen aus.`);
    });
});