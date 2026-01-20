function toggleMenu() {
    document.getElementById("sideMenu").classList.toggle("show");
}

let dataMahasiswa = {};

document.getElementById("formMahasiswa").addEventListener("submit", function(e){
    e.preventDefault();

    dataMahasiswa.nama = nama.value;
    dataMahasiswa.nim = nim.value;
    dataMahasiswa.email = email.value;

    this.reset();
});

document.getElementById("formTugas").addEventListener("submit", function(e){
    e.preventDefault();

    if (!dataMahasiswa.nama) {
        alert("Isi data mahasiswa dulu!");
        return;
    }

    let file = fileTugas.files[0];
    let fileURL = URL.createObjectURL(file);

    let row = tabelData.insertRow();
    row.insertCell(0).innerHTML = dataMahasiswa.nama;
    row.insertCell(1).innerHTML = dataMahasiswa.nim;
    row.insertCell(2).innerHTML = dataMahasiswa.email;
    row.insertCell(3).innerHTML = namaTugas.value;
    row.insertCell(4).innerHTML =
        `<a href="${fileURL}" target="_blank">Buka</a>`;

    this.reset();
});
function toggleVisi() {
    document.getElementById("visi").classList.toggle("show");
}

function toggleMisi() {
    document.getElementById("misi").classList.toggle("show");
}

document.querySelectorAll(".submenu").forEach(item => {
    item.classList.remove("show");
});