const form = document.getElementById("appointmentForm");
const appointments = document.getElementById("appointments");
const search = document.getElementById("search");

let appointmentList = JSON.parse(localStorage.getItem("appointments")) || [];

showAppointments();

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const visit = document.getElementById("visit").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

   if (name === "" || phone === "" || visit === "" || date === "" || time === "") {
    alert("الرجاء تعبئة جميع البيانات");
    return;
}

if (!/^05\d{8}$/.test(phone)) {
    alert("رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام");
    return;
}

const today = new Date().toISOString().split("T")[0];

if (date < today) {
    alert("لا يمكن اختيار تاريخ سابق");
    return;
}

  const appointment = {
    name: name,
    phone: phone,
    visit: visit,
    date: date,
    time: time,
    status: "قيد الانتظار"
};

    appointmentList.push(appointment);

    saveAppointments();

    showAppointments();

    form.reset();
});

function saveAppointments() {
    localStorage.setItem("appointments", JSON.stringify(appointmentList));
}

function showAppointments(list = appointmentList) {

    appointments.innerHTML = "";

    list.forEach(function(appointment, index) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${appointment.name}</td>
            <td>${appointment.phone}</td>
            <td>${appointment.visit}</td>
            <td>${appointment.date}</td>
            <td>${appointment.time}</td>
            <td>
    <select onchange="changeStatus(${index}, this.value)">
        <option value="قيد الانتظار" ${appointment.status === "قيد الانتظار" ? "selected" : ""}>قيد الانتظار</option>
        <option value="مؤكد" ${appointment.status === "مؤكد" ? "selected" : ""}>مؤكد</option>
        <option value="مكتمل" ${appointment.status === "مكتمل" ? "selected" : ""}>مكتمل</option>
    </select>
</td>
            <td>
                <button onclick="deleteAppointment(${index})">
                    حذف
                </button>
            </td>
        `;

        appointments.appendChild(row);
    });
    document.getElementById("appointmentCount").textContent = appointmentList.length;
}

function deleteAppointment(index) {

    const confirmDelete = confirm("هل أنت متأكد من حذف الموعد؟");

    if (confirmDelete) {
        appointmentList.splice(index, 1);

        saveAppointments();

        showAppointments();
    }
}

function changeStatus(index, status) {

    appointmentList[index].status = status;

    saveAppointments();

    showAppointments();
}

search.addEventListener("input", function() {

    const searchText = search.value.toLowerCase();

    const filteredList = appointmentList.filter(function(appointment) {

        return appointment.name.toLowerCase().includes(searchText);
    });

    showAppointments(filteredList);
});