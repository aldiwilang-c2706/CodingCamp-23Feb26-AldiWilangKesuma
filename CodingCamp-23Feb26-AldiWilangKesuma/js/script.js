window.onload = function(){
    document.getElementById("popup").style.display = "flex";
};


function simpanNama(){

let nama = document.getElementById("popupNama").value;

if(nama==""){
alert("Nama wajib diisi!");
return;
}

document.getElementById("welcome").innerHTML =
"Hi " + nama + ", Welcome To Kesuma Tech Nusantara";

document.getElementById("popup").style.display="none";

}


function formatTanggal(inputTanggal){

let dateObj = new Date(inputTanggal);

let hari = dateObj.getDate();
let bulan = dateObj.getMonth() + 1;
let tahun = dateObj.getFullYear();

if(hari < 10){
    hari = "0" + hari;
}
if(bulan < 10){
    bulan = "0" + bulan;
}

return hari + "-" + bulan + "-" + tahun;
}


function formatCurrentTime(){

let now = new Date();

let hari = now.getDate();
let bulan = now.getMonth() + 1;
let tahun = now.getFullYear();

let jam = now.getHours();
let menit = now.getMinutes();
let detik = now.getSeconds();

if(hari < 10) hari = "0" + hari;
if(bulan < 10) bulan = "0" + bulan;
if(jam < 10) jam = "0" + jam;
if(menit < 10) menit = "0" + menit;
if(detik < 10) detik = "0" + detik;

return hari + "-" + bulan + "-" + tahun + 
" | " + jam + ":" + menit + ":" + detik + " WIB";
}


function submitForm(){

let nama = document.getElementById("nama").value;
let tanggal = document.getElementById("tanggal").value;
let pesan = document.getElementById("pesan").value;

let gender = document.querySelector('input[name="gender"]:checked');

if(nama=="" || tanggal=="" || pesan=="" || !gender){
alert("Semua field wajib diisi!");
return false;
}

let tanggalRapi = formatTanggal(tanggal);

let waktuRapi = formatCurrentTime();

document.getElementById("hasil").innerHTML =
"<strong>Current Time:</strong><br>" + waktuRapi + "<br><br>" +
"Nama : " + nama + "<br>" +
"Tanggal Lahir : " + tanggalRapi + "<br>" +
"Jenis Kelamin : " + gender.value + "<br>" +
"Pesan : " + pesan;

return false;

}
