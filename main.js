const etaEl = document.getElementById('età');
const distanzaEl = document.getElementById('distanza');
const btnEl = document.getElementById('btn')
const costoTotaleEl = document.getElementById('costoTotale')
const formEl = document.getElementById('form')


formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    let totalPrice = 0.21 * parseFloat(distanzaEl.value)

    if (etaEl.value < 18) {
        totalPrice = totalPrice - (totalPrice * 0.20)
    } else if (etaEl.value > 65) {
        totalPrice = totalPrice - (totalPrice * 0.40)
    }
    costoTotaleEl.innerText = 'il costo totale del biglietto è: ' + totalPrice.toFixed(2) + '€';

    if (etaEl.value == '' || distanzaEl.value == '') {
        return costoTotaleEl.innerText = 'Inserisci i dati richiesti!'
    }
})







