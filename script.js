function calculatePressureLoss() {
    const diameter = parseFloat(document.getElementById('diameter').value);
    const flowRate = parseFloat(document.getElementById('flowRate').value);
    const lengthMeters = parseFloat(document.getElementById('length').value);
    const angle = parseFloat(document.getElementById('angle').value);

    if (isNaN(diameter) || isNaN(flowRate) || isNaN(lengthMeters) || isNaN(angle)) {
        document.getElementById('result').innerText = "Ingrese valores válidos.";
        return;
    }

    // Convertir la longitud de metros a pies
    const lengthFeet = lengthMeters * 3.28084;

    // Calcular la pérdida de presión por fricción
    const PF = diameter * (flowRate / 100) ** 2 * (lengthFeet / 100);
    const altura = lengthFeet * Math.sin(angle * Math.PI / 180);
    const perdida_altura = altura * 1.5;
    const PF_total = PF + perdida_altura;

    document.getElementById('result').innerText = `Total ${PF_total.toFixed(2)} PSI.`;
}

function showNotes() {
    document.getElementById('notesModal').style.display = "block";
}

function closeNotes() {
    document.getElementById('notesModal').style.display = "none";
}

// Cerrar la ventana modal cuando el usuario haga clic fuera de ella
window.onclick = function(event) {
    const modal = document.getElementById('notesModal');
    if (event.target === modal) {
        modal.style.display = "none";
    }
}
