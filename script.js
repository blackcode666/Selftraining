// State kalkulator
let nilaiSaatIni = '';
let nilaiSebelumnya = '';
let operatorTerpilih = null;

function getDisplay() {
    return document.getElementById('display');
}

// Menangani klik tombol angka
function pencetAngka(angka) {
    const display = getDisplay();
    if (!display) return;

    nilaiSaatIni += angka;
    display.value = nilaiSaatIni;
}

// Menangani klik tombol operator (+, -, *, /)
function pilihOperator(operator) {
    if (nilaiSaatIni === '') return;

    if (nilaiSebelumnya !== '') {
        hitungHasil();
    }

    operatorTerpilih = operator;
    nilaiSebelumnya = nilaiSaatIni;
    nilaiSaatIni = '';
}

// Menghitung hasil saat tombol "=" ditekan
function hitungHasil() {
    const display = getDisplay();
    if (!display) return;

    if (nilaiSebelumnya === '' || nilaiSaatIni === '' || operatorTerpilih === null) {
        return;
    }

    let a = parseFloat(nilaiSebelumnya);
    let b = parseFloat(nilaiSaatIni);
    let hasil;

    switch (operatorTerpilih) {
        case '+':
            hasil = a + b;
            break;
        case '-':
            hasil = a - b;
            break;
        case '*':
            hasil = a * b;
            break;
        case '/':
            if (b === 0) {
                display.value = 'Error';
                nilaiSaatIni = '';
                nilaiSebelumnya = '';
                operatorTerpilih = null;
                return;
            }
            hasil = a / b;
            break;
        default:
            return;
    }

    display.value = hasil;
    nilaiSaatIni = hasil.toString();
    nilaiSebelumnya = '';
    operatorTerpilih = null;
}

// Menghapus semua nilai (tombol "C")
function hapus() {
    const display = getDisplay();
    if (!display) return;

    nilaiSaatIni = '';
    nilaiSebelumnya = '';
    operatorTerpilih = null;
    display.value = '';
}