let currentDate = new Date();
let selectedDate = null;

const monthYear = document.getElementById('monthYear');
const calendarDays = document.getElementById('calendarDays');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dateDisplay = document.getElementById('dateDisplay');

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    monthYear.textContent = `${months[month]} ${year}`;
    
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const prevLastDate = new Date(year, month, 0).getDate();
    
    calendarDays.innerHTML = '';
    
    // Previous month days
    for (let i = firstDay; i > 0; i--) {
        const day = createDayElement(prevLastDate - i + 1, 'prev-month');
        calendarDays.appendChild(day);
    }
    
    // Current month days
    for (let i = 1; i <= lastDate; i++) {
        const day = createDayElement(i, 'current-month');
        
        // Check if it's today
        const today = new Date();
        if (year === today.getFullYear() && 
            month === today.getMonth() && 
            i === today.getDate()) {
            day.classList.add('today');
        }
        
        // Check if it's selected
        if (selectedDate && 
            year === selectedDate.getFullYear() && 
            month === selectedDate.getMonth() && 
            i === selectedDate.getDate()) {
            day.classList.add('selected');
        }
        
        day.addEventListener('click', () => selectDate(year, month, i));
        calendarDays.appendChild(day);
    }
    
    // Next month days
    const totalDays = firstDay + lastDate;
    const remainingDays = totalDays % 7 === 0 ? 0 : 7 - (totalDays % 7);
    
    for (let i = 1; i <= remainingDays; i++) {
        const day = createDayElement(i, 'next-month');
        calendarDays.appendChild(day);
    }
}

function createDayElement(date, className) {
    const day = document.createElement('div');
    day.classList.add('day', className);
    day.textContent = date;
    return day;
}

function selectDate(year, month, date) {
    selectedDate = new Date(year, month, date);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = selectedDate.toLocaleDateString('en-US', options);
    renderCalendar();
}

prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

renderCalendar();