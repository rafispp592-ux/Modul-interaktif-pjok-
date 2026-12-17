const soal=[["Kemampuan otot untuk melakukan gerakan atau menahan beban disebut?", ["kelenturan", "kekuatan otot", "kecepatan", "keseimbangan"], 1], ["Salah satu latihan yang dapat digunakan untuk melatih kekuatan otot adalah?", ["membaca", "menggambar", "push-up", "berjalan santai"], 2], ["Pada saat melakukan push-up, bagian tubuh yang digunakan sebagai tumpuan utama adalah?", ["tangan dan kaki", "kepala dan punggung", "perut dan kepala", "lutut dan kepala"], 0], ["Plank dilakukan dengan cara?", ["berlari secepat mungkin", "mempertahankan posisi tubuh tetap stabil", "melompat setinggi mungkin", "mengayunkan tangan terus-menerus"], 1], ["Sebelum melakukan latihan push-up dan plank, sebaiknya peserta didik melakukan?", ["tidur", "makan sebanyak-banyaknya", "pemanasan", "duduk diam"], 2], ["Ketika melakukan latihan kekuatan otot, kita sebaiknya?", ["memaksakan diri", "melakukan latihan sesuai kemampuan", "mengabaikan rasa sakit", "berlomba tanpa memperhatikan keselamatan"], 1], ["Salah satu manfaat latihan push-up dan plank adalah ....", ["meningkatkan kekuatan otot", "membuat tubuh selalu lelah", "mengurangi keseimbangan tubuh", "membuat tubuh tidak aktif"], 0], ["Sikap yang tepat ketika melakukan latihan bersama teman adalah ....", ["mengejek teman", "tidak mengikuti aturan", "bekerja sama dan saling mendukung", "mengganggu teman yang sedang berlatih"], 2]];
const menu=document.getElementById("menu"),nav=document.querySelector("nav");
menu.onclick=()=>menu.setAttribute("aria-expanded",nav.classList.toggle("buka"));
nav.onclick=()=>{nav.classList.remove("buka");menu.setAttribute("aria-expanded",false)};
const kuis=document.getElementById("kuis");
function el(t,x,p){const e=document.createElement(t);e.textContent=x;p.appendChild(e);return e}
function mulai(){
  kuis.textContent="";let benar=0,dijawab=0;
  const nilai=document.createElement("strong");
  soal.forEach(([t,opsi,k],n)=>{
    el("h3",n+1+". "+t,kuis);
    const tombol=opsi.map(o=>el("button",o,kuis)),umpan=el("p","",kuis);
    tombol.forEach((b,i)=>b.onclick=()=>{
      tombol.forEach(x=>x.disabled=true);
      tombol[k].className="benar";
      if(i===k){benar++;umpan.textContent="Benar, hebat!"}
      else{b.className="salah";umpan.textContent="Belum tepat. Jawabannya: "+opsi[k]}
      if(++dijawab===soal.length)nilai.textContent="Nilaimu: "+Math.round(benar/soal.length*100);
    });
  });
  kuis.appendChild(nilai);
  el("button","Ulangi kuis",kuis).onclick=mulai;
}
mulai();
