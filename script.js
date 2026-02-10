window.onload = function() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if(!input.value) input.value = today;
    });
};
function checkStatus(selectElement) {
    const status = selectElement.value;
    const row = selectElement.parentElement.parentElement;

    if (status === "Done") {
        row.classList.add("row-done");
    } else {
        row.classList.remove("row-done");
    }
}
function changePriorityColor(selectElement) {
    const priority = selectElement.value;
    
    selectElement.style.backgroundColor = "white";
    selectElement.style.color = "black";

    if (priority === "高") {
        selectElement.style.backgroundColor = "#f18b8c";
    } else if (priority === "中") {
        selectElement.style.backgroundColor = "#ebcf71";
    } else if (priority === "低") {
        selectElement.style.backgroundColor = "#a4c9ee";
    }
}
function showStaffCheer(selectElement) {
    setTimeout(() => { cheerDisplay.classList.remove('show'); }, 1000);
    const staffName = selectElement.value;
    const cheerDisplay = document.getElementById('cheer-display');

    if (staffName !== "○○さん") {
        cheerDisplay.textContent = `${staffName}🔥頑張って！🔥`;
        
        cheerDisplay.classList.remove('show');
        void cheerDisplay.offsetWidth; 
        cheerDisplay.classList.add('show');
    } else {
        cheerDisplay.textContent = "";
        cheerDisplay.classList.remove('show');
    }
}