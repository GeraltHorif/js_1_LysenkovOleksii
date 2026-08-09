// Elements
const pairInput = document.getElementById('pair-input');
const pairList = document.getElementById('pair-list');
const addBtn = document.getElementById('add-btn');
const sortNameBtn = document.getElementById('sort-name-btn');
const sortValueBtn = document.getElementById('sort-value-btn');
const deleteBtn = document.getElementById('delete-btn');

let listData = [];

// Render the list in the DOM
function renderList() {
    console.log('Оновлення DOM. Поточний масив:', listData);
    pairList.innerHTML = '';

    listData.forEach((pair) => {
        const option = document.createElement('option');
        option.value = pair.id;
        option.textContent = `${pair.name}=${pair.value}`;
        pairList.appendChild(option);
    });
}

//  Button 'Add'
addBtn.onclick = function () {
    const inputValue = pairInput.value.trim();
    console.log(`Введено для додавання: "${inputValue}"`);

    const regex = /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ0-9]+\s*=\s*[a-zA-Zа-яА-ЯіІїЇєЄґҐ0-9]+$/;

    if (!regex.test(inputValue)) {
        console.warn('Валідація не пройдена');
        alert('Помилка! Формат має бути: Name=Value. Дозволено лише букви (латиниця/кирилиця) та цифри без пробілів усередині слів.');
        return;
    }

    const parts = inputValue.split('=');
    const name = parts[0].trim();
    const value = parts[1].trim();

    const newPair = {
        id: Date.now(),
        name: name,
        value: value
    };

    listData.push(newPair);
    console.log('Додано новий обєкт:', newPair);

    renderList();
    pairInput.value = '';
};

// Sort By Name
sortNameBtn.onclick = function () {
    console.log('Сортування за Name');
    listData.sort((a, b) => a.name.localeCompare(b.name));
    renderList();
};

// Sort By Value
sortValueBtn.onclick = function () {
    console.log('Сортування за Value');
    listData.sort((a, b) => a.value.localeCompare(b.value));
    renderList();
};

// Delete
deleteBtn.onclick = function () {
    const selectedOptions = Array.from(pairList.selectedOptions);

    if (selectedOptions.length === 0) {
        console.warn('Нічого не обрано для видалення');
        alert('Оберіть один або кілька елементів у списку для видалення!');
        return;
    }

    const selectedIds = selectedOptions.map(option => Number(option.value));
    console.log('Видаляємо елементи з ID:', selectedIds);

    listData = listData.filter(pair => !selectedIds.includes(pair.id));

    renderList();
};

// Strat
console.log('Ініціалізація додатка');
renderList();
