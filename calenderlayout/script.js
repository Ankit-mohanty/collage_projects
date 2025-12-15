const currentMonthElement = document.getElementById('current-month');
const currentYearElement = document.getElementById('current-year');
const daysElement = document.getElementById('calendar-days');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const todayBtn = document.getElementById('today-btn');
const clockElement = document.getElementById('clock');
const selectedDateDisplay = document.getElementById('selected-date-display');
const selectedDateText = document.getElementById('selected-date-text');
const eventModal = document.getElementById('event-modal');
const closeModalBtn = document.getElementById('close-modal');
const openModalBtn = document.getElementById('open-modal-btn');
const modalDateText = document.getElementById('modal-date');
const saveEventBtn = document.getElementById('save-event-btn');
const eventInput = document.getElementById('event-input');

let date = new Date();
let currYear = date.getFullYear();
let currMonth = date.getMonth();
let selectedDay = null; // Store the currently selected day object {day, month, year}

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const renderCalendar = () => {
    let firstDayOfMonth = new Date(currYear, currMonth, 1).getDay();
    let lastDateOfMonth = new Date(currYear, currMonth + 1, 0).getDate();
    let lastDateOfLastMonth = new Date(currYear, currMonth, 0).getDate();
    let lastDayOfMonth = new Date(currYear, currMonth, lastDateOfMonth).getDay();

    let liTag = "";

    // Previous Month
    for (let i = firstDayOfMonth; i > 0; i--) {
        liTag += `<li class="inactive">${lastDateOfLastMonth - i + 1}</li>`;
    }

    // Current Month
    for (let i = 1; i <= lastDateOfMonth; i++) {
        let isToday = i === new Date().getDate() && currMonth === new Date().getMonth() && currYear === new Date().getFullYear();
        let isSelected = selectedDay && selectedDay.day === i && selectedDay.month === currMonth && selectedDay.year === currYear;
        
        let activeClass = isToday ? 'active' : '';
        let selectedClass = isSelected ? 'selected' : '';
        
        liTag += `<li class="${activeClass} ${selectedClass}" onclick="selectDate(${i})">${i}</li>`;
    }

    // Next Month
    for (let i = lastDayOfMonth; i < 6; i++) {
        liTag += `<li class="inactive">${i - lastDayOfMonth + 1}</li>`;
    }

    currentMonthElement.innerText = months[currMonth];
    currentYearElement.innerText = currYear;
    daysElement.innerHTML = liTag;
}

const selectDate = (day) => {
    selectedDay = { day, month: currMonth, year: currYear };
    renderCalendar(); // Re-render to update 'selected' class
    
    selectedDateDisplay.classList.remove('hidden');
    selectedDateText.innerText = `${months[currMonth]} ${day}, ${currYear}`;
}

// Modal Logic
openModalBtn.addEventListener('click', () => {
    if(selectedDay) {
        modalDateText.innerText = `Event for: ${months[selectedDay.month]} ${selectedDay.day}, ${selectedDay.year}`;
        eventModal.classList.remove('hidden');
        eventInput.value = ""; 
        eventInput.focus();
    }
});

closeModalBtn.addEventListener('click', () => {
    eventModal.classList.add('hidden');
});

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target == eventModal) {
        eventModal.classList.add('hidden');
    }
});

saveEventBtn.addEventListener('click', () => {
    const eventName = eventInput.value;
    if(eventName) {
        alert(`Event "${eventName}" saved for ${months[selectedDay.month]} ${selectedDay.day}!`);
        eventModal.classList.add('hidden');
    }
});

// Navigation Event Listeners
prevBtn.addEventListener('click', () => {
    currMonth--;
    if(currMonth < 0) {
        currMonth = 11;
        currYear--;
    }
    renderCalendar();
});

nextBtn.addEventListener('click', () => {
    currMonth++;
    if (currMonth > 11) {
        currMonth = 0;
        currYear++;
    }
    renderCalendar();
});

todayBtn.addEventListener('click', () => {
    let now = new Date();
    currMonth = now.getMonth();
    currYear = now.getFullYear();
    selectedDay = { day: now.getDate(), month: currMonth, year: currYear }; // Auto-select today
    renderCalendar();
    selectDate(now.getDate());
});

// Clock Function
const updateClock = () => {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    const strTime = `${hours}:${minutes} ${ampm}`;
    clockElement.innerText = strTime;
}

// Initial Call
setInterval(updateClock, 1000);
updateClock();
renderCalendar();
