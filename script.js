// Функция добавления калорий (общая для всех)
function addCalories(name, cal, resId, listId) {
    let resElement = document.getElementById(resId);
    let listElement = document.getElementById(listId);
    
    let currentTotal = parseInt(resElement.innerText);
    resElement.innerText = currentTotal + cal;
    
    listElement.innerHTML += `<div>${name} (${cal} ккал)</div>`;
}

// 1. ЗАВТРАК
let peoples1 = [
    { Name: "Кофе", Cal: 5 },
    { Name: "Молоко", Cal: 60 },
    { Name: "Хлеб", Cal: 250 }
];

function f1() {
    document.getElementById("res1").innerHTML = `
        <div class="card col-12 p-4 shadow">
            <h5>Добавить завтрак</h5>
            <input oninput="searchPerson1()" id="name1" class="form-control" placeholder="Поиск продукта..." type="text">
            <div class="row mt-3" id="food1"></div>
        </div>`;
    showPeoples1();
}

function showPeoples1() {
    let html = peoples1.map(item => renderCard(item, 'resCal1', 'resAll1')).join('');
    document.getElementById("food1").innerHTML = html;
}

function searchPerson1() {
    let val = document.getElementById('name1').value.toLowerCase();
    let res = peoples1.filter(item => item.Name.toLowerCase().includes(val));
    document.getElementById("food1").innerHTML = res.map(item => renderCard(item, 'resCal1', 'resAll1')).join('');
}

// 2. ОБЕД
let peoples2 = [
    { Name: "Суп", Cal: 150 },
    { Name: "Курица", Cal: 300 },
    { Name: "Салат", Cal: 100 }
];

function f2() {
    document.getElementById("res1").innerHTML = `
        <div class="card col-12 p-4 shadow">
            <h5>Добавить обед</h5>
            <input oninput="searchPerson2()" id="name2" class="form-control" placeholder="Поиск..." type="text">
            <div class="row mt-3" id="food2"></div>
        </div>`;
    showPeoples2();
}

function showPeoples2() {
    let html = peoples2.map(item => renderCard(item, 'resCal2', 'resAll2')).join('');
    document.getElementById("food2").innerHTML = html;
}

function searchPerson2() {
    let val = document.getElementById('name2').value.toLowerCase();
    let res = peoples2.filter(item => item.Name.toLowerCase().includes(val));
    document.getElementById("food2").innerHTML = res.map(item => renderCard(item, 'resCal2', 'resAll2')).join('');
}

// 3. УЖИН
let peoples3 = [
    { Name: "Рыба", Cal: 200 },
    { Name: "Рис", Cal: 130 },
    { Name: "Овощи", Cal: 50 }
];

function f3() {
    document.getElementById("res1").innerHTML = `
        <div class="card col-12 p-4 shadow">
            <h5>Добавить ужин</h5>
            <input oninput="searchPerson3()" id="name3" class="form-control" placeholder="Поиск..." type="text">
            <div class="row mt-3" id="food3"></div>
        </div>`;
    showPeoples3();
}

function showPeoples3() {
    let html = peoples3.map(item => renderCard(item, 'resCal3', 'resAll3')).join('');
    document.getElementById("food3").innerHTML = html;
}

function searchPerson3() {
    let val = document.getElementById('name3').value.toLowerCase();
    let res = peoples3.filter(item => item.Name.toLowerCase().includes(val));
    document.getElementById("food3").innerHTML = res.map(item => renderCard(item, 'resCal3', 'resAll3')).join('');
}

// 4. ПЕРЕКУС
let peoples4 = [
    { Name: "Яблоко", Cal: 50 },
    { Name: "Орехи", Cal: 150 },
    { Name: "Йогурт", Cal: 90 }
];

function f4() {
    document.getElementById("res1").innerHTML = `
        <div class="card col-12 p-4 shadow">
            <h5>Добавить перекус</h5>
            <input oninput="searchPerson4()" id="name4" class="form-control" placeholder="Поиск..." type="text">
            <div class="row mt-3" id="food4"></div>
        </div>`;
    showPeoples4();
}

function showPeoples4() {
    let html = peoples4.map(item => renderCard(item, 'resCal4', 'resAll4')).join('');
    document.getElementById("food4").innerHTML = html;
}

function searchPerson4() {
    let val = document.getElementById('name4').value.toLowerCase();
    let res = peoples4.filter(item => item.Name.toLowerCase().includes(val));
    document.getElementById("food4").innerHTML = res.map(item => renderCard(item, 'resCal4', 'resAll4')).join('');
}

// Вспомогательная функция для отрисовки карточки
function renderCard(item, resId, listId) {
    return `
    <div class="col-12 mb-2">
        <div class="card p-2 border-primary" style="cursor:pointer" onclick="addCalories('${item.Name}', ${item.Cal}, '${resId}', '${listId}')">
            <div class="d-flex justify-content-between align-items-center">
                <span class="text-success fw-bold">${item.Name}</span>
                <span class="badge bg-secondary">${item.Cal} ккал</span>
            </div>
        </div>
    </div>`;
}




