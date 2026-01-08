const MAX = 5;
let parking = [];
let front = -1, rear = -1;

const output = document.getElementById('output');
const formContainer = document.getElementById('formContainer');

document.getElementById('parkBtn').addEventListener('click', showParkForm);
document.getElementById('removeBtn').addEventListener('click', showRemoveForm);
document.getElementById('displayBtn').addEventListener('click', displayAllCars);
document.getElementById('themeIcon').addEventListener('click', toggleTheme);

// Load theme on page load
window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        setDarkTheme();
    } else {
        setLightTheme();
    }
});

function showParkForm() {
    formContainer.innerHTML = `
        <form id="parkForm">
            <input type="text" id="ownerName" placeholder="Owner Name" required>
            <input type="text" id="numberPlate" placeholder="Car Number Plate" required>
            <input type="text" id="carModel" placeholder="Car Model" required>
            <input type="text" id="mobileNo" placeholder="Mobile Number" required>
            <button type="submit" class="submit-btn">Park Car</button>
        </form>
    `;
    document.getElementById('parkForm').addEventListener('submit', parkCar);
}

function parkCar(event) {
    event.preventDefault();
    if (rear === MAX - 1) {
        document.getElementById('output').textContent = 'Parking is FULL! No space available.';
        return;
    }

    const c = {
        ownerName: document.getElementById('ownerName').value,
        numberPlate: document.getElementById('numberPlate').value,
        carModel: document.getElementById('carModel').value,
        mobileNo: document.getElementById('mobileNo').value
    };

    if (front === -1) front = 0;
    rear++;
    parking[rear] = c;

    document.getElementById('output').textContent = 'Car parked successfully.';
    formContainer.innerHTML = '';
}

function showRemoveForm() {
    formContainer.innerHTML = `
        <form id="removeForm">
            <input type="text" id="removePlate" placeholder="Car Number Plate to remove" required>
            <button type="submit" class="submit-btn">Remove Car</button>
        </form>
    `;
    document.getElementById('removeForm').addEventListener('submit', removeCar);
}

function removeCar(event) {
    event.preventDefault();
    if (front === -1) {
        document.getElementById('output').textContent = 'Parking is EMPTY! No cars to remove.';
        return;
    }

    const plate = document.getElementById('removePlate').value;
    let found = false;
    let index = -1;
    for (let i = front; i <= rear; i++) {
        if (parking[i].numberPlate === plate) {
            found = true;
            index = i;
            break;
        }
    }

    if (!found) {
        document.getElementById('output').textContent = `Car with number plate ${plate} not found in parking.`;
        return;
    }

    let details = `--- Car Leaving Parking ---
Owner Name: ${parking[index].ownerName}
Number Plate: ${parking[index].numberPlate}
Car Model: ${parking[index].carModel}
Mobile Number: ${parking[index].mobileNo}`;

    // Shift elements to the left
    for (let i = index; i < rear; i++) {
        parking[i] = parking[i + 1];
    }
    rear--;
    if (front > rear) {
        front = rear = -1;
    }

    document.getElementById('output').textContent = details;
    formContainer.innerHTML = '';
}

function displayAllCars() {
    const output = document.getElementById('output');
    if (front === -1) {
        output.innerHTML = '<p>Parking is EMPTY.</p>';
        return;
    }

    let table = '<h2>All Parked Cars</h2><table border="1" style="width:100%; border-collapse:collapse;"><tr><th>Owner Name</th><th>Number Plate</th><th>Car Model</th><th>Mobile Number</th></tr>';
    for (let i = front; i <= rear; i++) {
        table += `<tr><td>${parking[i].ownerName}</td><td>${parking[i].numberPlate}</td><td>${parking[i].carModel}</td><td>${parking[i].mobileNo}</td></tr>`;
    }
    table += '</table>';
    output.innerHTML = table;
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');
    if (document.body.classList.contains('dark-theme')) {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
        localStorage.setItem('theme', 'dark');
    } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
        localStorage.setItem('theme', 'light');
    }
}

function setLightTheme() {
    document.body.classList.remove('dark-theme');
    document.getElementById('sunIcon').style.display = 'block';
    document.getElementById('moonIcon').style.display = 'none';
    localStorage.setItem('theme', 'light');
}

function setDarkTheme() {
    document.body.classList.add('dark-theme');
    document.getElementById('sunIcon').style.display = 'none';
    document.getElementById('moonIcon').style.display = 'block';
    localStorage.setItem('theme', 'dark');
}