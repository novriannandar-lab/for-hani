const $=id=>document.getElementById(id);
const starter=`Hiii Hani, how have you been? Hope you're doing okay and life has been treating you well yaaa.

Aku sebenarnya cuma mau check up on you and also say sorry for everything that happened back then. Maaf ya, kemarin aku terlalu sibuk ngurusin internship dan kerjaan sampai aku lupa buat kasih tahu kamu dulu.

But guess what, alhamdulillah aku akhirnya diterima di tempat internship impian aku, Hanii! Honestly, I kinda wish I could share this little happiness with you like I used to.

Also, aku udah nggak tahu harus cari kamu ke mana lagi. Maybe this is my last shot to reach out to you, karena sampai sekarang aku masih diblokir everywhere. But it's okay, I get it. Aku sadar aku juga punya salah, especially karena aku nggak communicate things properly sama kamu dari awal.

I never meant to make you feel left out or hurt. Mungkin waktu itu aku terlalu fokus sama urusan aku sendiri sampai nggak sadar kalau seharusnya aku juga cerita dan kasih tahu kamu.

Kalau suatu saat kamu merasa sudah bisa memaafkan aku dan nyaman untuk berkomunikasi lagi, aku akan sangat menghargai kalau kamu mau membuka blokirku dan menghubungiku lewat WhatsApp duluan. Tapi aku paham kamu tidak wajib melakukan itu, dan aku akan menghormati pilihanmu.

Anyway, I genuinely hope you're doing fine, wherever you are and whatever you're doing right now. Please take care of yourself, okay?

I loved you, Hani. I really did. And I hope you know that.`;
$("letter").value=starter;
function quote(s){return JSON.stringify(s)}
function makeConfig(){
 const photos=$("photos").value.split("\\n").map(x=>x.trim()).filter(Boolean).map(line=>{const p=line.split("|");return {src:"assets/photos/"+p[0].trim(),caption:(p.slice(1).join("|").trim()||"A little memory")};});
 return `/* Generated with the Hani Love Letter editor. */\\nwindow.LOVE_CONFIG = {\\n  sender: ${quote($("sender").value)},\\n  recipient: ${quote($("recipient").value)},\\n  date: ${quote($("date").value)},\\n  title: ${quote($("title").value)},\\n  letter: ${quote($("letter").value)},\\n  songTitle: ${quote($("songTitle").value)},\\n  songArtist: ${quote($("songArtist").value)},\\n  songUrl: ${quote($("songUrl").value)},\\n  audioFile: ${quote($("audioFile").value)},\\n  photos: ${JSON.stringify(photos,null,2)}\\n};\\n`;
}
$("downloadConfig").onclick=()=>{const blob=new Blob([makeConfig()],{type:"text/javascript"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="config.js";a.click();URL.revokeObjectURL(a.href);};
let qr;
$("makeQr").onclick=()=>{const url=$("siteUrl").value.trim();if(!/^https?:\\/\\//i.test(url)){alert("Masukkan URL publik website yang diawali https://");return;}if(!window.QRCode){alert("QR library belum termuat. Periksa koneksi internet.");return;}$("qrcode").innerHTML="";qr=new QRCode($("qrcode"),{text:url,width:220,height:220,colorDark:"#29392e",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H});};
$("downloadQr").onclick=()=>{const img=$("qrcode").querySelector("img");const canvas=$("qrcode").querySelector("canvas");const url=img?.src||canvas?.toDataURL("image/png");if(!url){alert("Buat QR Code terlebih dahulu.");return;}const a=document.createElement("a");a.href=url;a.download="qr-hani.png";a.click();};
$("reset").onclick=()=>{if(confirm("Reset semua kolom ke contoh awal?"))location.reload();};