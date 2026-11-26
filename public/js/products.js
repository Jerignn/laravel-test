const form = document.getElementById('product-form');
const submitButton = document.getElementById('submit-button');
const nameInput = document.getElementById('name');
const quantityInput = document.getElementById('quantity');
const priceInput = document.getElementById('price');
const tableBody = document.getElementById('product-rows');
const sumTotalCell = document.getElementById('sum-total');
const message = document.getElementById('message');
const productsUrl = document.getElementById('app').dataset.productsUrl;
const csrfToken = document.querySelector('meta[name="csrf-token"]').content;

let products = [];
let editingId = null;

loadProducts();

form.addEventListener('submit', async function (event) {
    event.preventDefault();
    hideMessage();
    clearErrors(form);
    submitButton.disabled = true;

    const result = await sendRequest('POST', productsUrl, {
        name: nameInput.value,
        quantity: quantityInput.value,
        price: priceInput.value,
    });

    submitButton.disabled = false;

    if (result.ok) {
        form.reset();
        nameInput.focus();
        showProducts(result.data);
        showMessage('Product added.', 'success');
    } else {
        showErrors(form, result.data);
    }
});

async function loadProducts() {
    const result = await sendRequest('GET', productsUrl);

    if (result.ok) {
        showProducts(result.data);
    } else {
        showMessage(result.data.message, 'danger');
    }
}

async function saveRow(row, id) {
    hideMessage();
    clearErrors(row);

    const result = await sendRequest('PUT', productsUrl + '/' + id, {
        name: row.querySelector('[name="name"]').value,
        quantity: row.querySelector('[name="quantity"]').value,
        price: row.querySelector('[name="price"]').value,
    });

    if (result.ok) {
        editingId = null;
        showProducts(result.data);
        showMessage('Product updated.', 'success');
    } else {
        showErrors(row, result.data);
    }
}

async function sendRequest(method, url, values) {
    const options = {
        method: method,
        headers: {
            'Accept': 'application/json',
            'X-CSRF-TOKEN': csrfToken,
        },
    };

    if (values) {
        options.body = new URLSearchParams(values);
    }

    try {
        const response = await fetch(url, options);
        const data = await response.json();
        return { ok: response.ok, data: data };
    } catch (error) {
        return { ok: false, data: { message: 'Something went wrong. Please try again.' } };
    }
}

function showProducts(data) {
    products = data.products;
    sumTotalCell.textContent = formatMoney(data.sum_total);
    renderTable();
}

function renderTable() {
    tableBody.innerHTML = '';

    if (products.length === 0) {
        const row = document.createElement('tr');
        const cell = addCell(row, 'No products yet.', 'text-center text-body-secondary py-4');
        cell.colSpan = 6;
        tableBody.appendChild(row);
        return;
    }

    products.forEach(function (product) {
        if (product.id === editingId) {
            tableBody.appendChild(createEditRow(product));
        } else {
            tableBody.appendChild(createRow(product));
        }
    });
}

function createRow(product) {
    const row = document.createElement('tr');

    addCell(row, product.name);
    addCell(row, product.quantity, 'text-end');
    addCell(row, formatMoney(product.price), 'text-end');
    addCell(row, formatDate(product.submitted_at));
    addCell(row, formatMoney(product.total_value), 'text-end');

    const actionCell = addCell(row, '', 'text-end');
    actionCell.appendChild(createButton('Edit', 'btn-outline-secondary', function () {
        editingId = product.id;
        renderTable();
    }));

    return row;
}

function createEditRow(product) {
    const row = document.createElement('tr');
    row.className = 'table-active';

    row.appendChild(createInputCell('name', 'Product name', product.name));
    row.appendChild(createInputCell('quantity', 'Quantity in stock', product.quantity));
    row.appendChild(createInputCell('price', 'Price per item', product.price.toFixed(2)));
    addCell(row, formatDate(product.submitted_at));
    addCell(row, formatMoney(product.total_value), 'text-end');

    const actionCell = addCell(row, '', 'text-end text-nowrap');
    actionCell.appendChild(createButton('Save', 'btn-primary me-1', function () {
        saveRow(row, product.id);
    }));
    actionCell.appendChild(createButton('Cancel', 'btn-outline-secondary', function () {
        editingId = null;
        renderTable();
    }));

    row.addEventListener('keydown', function (event) {
        if (event.target.tagName !== 'INPUT') {
            return;
        }
        if (event.key === 'Enter') {
            saveRow(row, product.id);
        }
        if (event.key === 'Escape') {
            editingId = null;
            renderTable();
        }
    });

    return row;
}

function addCell(row, text, className) {
    const cell = document.createElement('td');
    cell.textContent = text;

    if (className) {
        cell.className = className;
    }

    row.appendChild(cell);
    return cell;
}

function createInputCell(name, label, value) {
    const cell = document.createElement('td');

    const input = document.createElement('input');
    input.type = 'text';
    input.name = name;
    input.value = value;
    input.className = 'form-control form-control-sm';
    input.setAttribute('aria-label', label);

    const error = document.createElement('div');
    error.className = 'invalid-feedback';

    cell.appendChild(input);
    cell.appendChild(error);
    return cell;
}

function createButton(text, className, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.className = 'btn btn-sm ' + className;
    button.addEventListener('click', onClick);
    return button;
}

function showErrors(container, data) {
    if (!data.errors) {
        showMessage(data.message, 'danger');
        return;
    }

    for (const field in data.errors) {
        const input = container.querySelector('[name="' + field + '"]');
        input.classList.add('is-invalid');
        input.nextElementSibling.textContent = data.errors[field][0];
    }
}

function clearErrors(container) {
    container.querySelectorAll('.is-invalid').forEach(function (input) {
        input.classList.remove('is-invalid');
    });
}

function showMessage(text, type) {
    message.textContent = text;
    message.className = 'alert alert-' + type;
}

function hideMessage() {
    message.className = 'alert d-none';
}

function formatMoney(number) {
    return Number(number).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(isoDate) {
    return new Date(isoDate).toLocaleString();
}
