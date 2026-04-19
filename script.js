<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KB Travel Agency - Sihirbaz</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background-color: #2c3e50; 
            background-size: cover;          
            background-position: center;     
            background-attachment: fixed;    
            transition: background-image 0.5s ease-in-out; 
        }

        .panel {
            background-color: rgba(255, 255, 255, 0.96);
            padding: 35px;
            border-radius: 16px;
            box-shadow: 0 25px 50px rgba(0,0,0,0.5);
            width: 420px;
            backdrop-filter: blur(5px);
            max-height: 90vh;
            overflow-y: auto;
        }

        h2 { 
            text-align: center; color: #1c3e75; margin-bottom: 25px; font-weight: 800; letter-spacing: 1px;
        }
        
        .form-group { margin-bottom: 20px; }
        label { display: block; font-weight: 700; margin-bottom: 8px; color: #444; font-size: 14px; }
        
        select, input[type="number"], input[type="text"] {
            width: 100%; padding: 14px; border: 2px solid #e0e0e0; border-radius: 8px; box-sizing: border-box; font-size: 15px; transition: border-color 0.3s;
        }
        select:focus, input:focus { border-color: #2a6592; outline: none; }

        .kisiler-grup { display: flex; gap: 12px; }
        .kisi-kutu { flex: 1; }
        .kisi-kutu small { display: block; font-size: 11px; color: #777; margin-top: 4px; font-weight: 600; }

        .paket-secimi { display: flex; gap: 15px; margin-bottom: 20px; }
        .paket-kutu {
            flex: 1; padding: 15px; border: 2px solid #ddd; border-radius: 8px; cursor: pointer; text-align: center; position: relative; background: white; transition: all 0.3s;
        }
        .paket-kutu:has(input:checked) {
            border-color: #e67e22; background-color: #fff3e0; color: #d35400; font-weight: bold; box-shadow: 0 4px 10px rgba(230, 126, 34, 0.2);
        }
        .paket-kutu input { display: none; }
        
        .tooltip-text {
            visibility: hidden; width: 180px; background-color: #333; color: #fff; text-align: center; border-radius: 6px; padding: 8px; position: absolute; z-index: 10; bottom: 110%; left: 50%; margin-left: -90px; opacity: 0; transition: opacity 0.3s; font-size: 11px; font-weight: normal; pointer-events: none;
        }
        .paket-kutu:hover .tooltip-text { visibility: visible; opacity: 1; }

        .ekstra-secenek {
            padding: 12px; border: 1px solid #ddd; border-radius: 8px; cursor: pointer; display: flex; align-items: center; background: white; transition: all 0.2s; margin-bottom: 10px; font-size: 14px;
        }
        .ekstra-secenek:hover { border-color: #aaa; background-color: #f9f9f9; }
        .ekstra-secenek:has(input:checked) {
            border-color: #27ae60; background-color: #eafaf1; color: #27ae60; font-weight: bold;
        }
        .ekstra-secenek input { width: 18px; height: 18px; margin-right: 10px; cursor: pointer; }

        .promo-kutusu { background-color: #fff3cd; border: 2px dashed #ffecb5; padding: 15px; border-radius: 8px; }
        .promo-bilgi { font-size: 12px; color: #856404; margin-top: 5px; display: block; font-weight: bold; }

        button {
            width: 100%; padding: 16px; background: linear-gradient(to right, #e67e22, #d35400); color: white; border: none; border-radius: 8px; font-size: 17px; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; margin-top: 10px; font-weight: 800; box-shadow: 0 5px 15px rgba(230, 126, 34, 0.3);
        }
        button:hover { transform: translateY(-3px); box-shadow: 0 10px 25px rgba(230, 126, 34, 0.5); }

        #sonuc {
            margin-top: 25px; padding: 20px; background-color: #edf7ed; border-radius: 12px; border: 2px solid #c8e6c9; display: none;
        }
        .sonuc-baslik { font-size: 18px; font-weight: bold; color: #2e7d32; margin-bottom: 10px; }
        .fiyat-detay { font-size: 15px; color: #555; margin-top: 10px; line-height: 1.7; }
        .toplam-fiyat { font-size: 26px; color: #1b5e20; font-weight: 900; margin-top: 15px; text-align: right; }
        .paket-etiketi { display: inline-block; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; margin-bottom: 5px;}
        .etiket-luks { background-color: #f1c40f; color: #000; }
        .etiket-eko { background-color: #95a5a6; color: white; }

        .adim-kutusu {
            animation: fadeIn 0.8s;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>

<div class="panel">
    <h2>✈️ KB Travel Agency</h2>

    <div class="form-group adim-kutusu" id="adim-1">
        <label>1. Rota Seçimi</label>
        <select id="sehir" onchange="sehirDegisikligiYap()">
            <option value="">-- Lütfen Şehir Seçiniz --</option>
            <option value="monaco">Monaco</option>
            <option value="amsterdam">Amsterdam</option>
            <option value="paris">Paris</option>
            <option value="barcelona">Barselona</option>
            <option value="milano">Milano</option>
            <option value="dusseldorf">Düsseldorf</option>
            <option value="mykonos">Mykonos</option>
        </select>
    </div>

    <div class="adim-kutusu" id="adim-2" style="display: none;">
        <label>2. Paket Tipi</label>
        <div class="paket-secimi">
            <label class="paket-kutu">
                <input type="radio" name="paket" value="ekonomik" onchange="adim3Ac()">
                <span>Ekonomik</span>
                <span class="tooltip-text">🏨 4 Yıldızlı Oteller<br>🍽️ Uygun Fiyatlı Restoranlar</span>
            </label>
            <label class="paket-kutu">
                <input type="radio" name="paket" value="luks" onchange="adim3Ac()">
                <span>Lüks (+%30)</span>
                <span class="tooltip-text">💎 5 Yıldızlı Oteller<br>🥂 Lüks Restoranlar</span>
            </label>
        </div>
    </div>

    <div class="adim-kutusu" id="adim-3" style="display: none;">
        <div class="form-group">
            <label>3. Konaklama Süresi</label>
            <input type="number" id="gece" value="1" min="1">
        </div>

        <label>Misafirler</label>
        <div class="kisiler-grup form-group">
            <div class="kisi-kutu">
                <input type="number" id="yetiskin" value="1" min="1" oninput="sonAdimiKontrolEt()">
                <small>Yetişkin</small>
            </div>
            <div class="kisi-kutu">
                <input type="number" id="ogrenci" value="0" min="0" oninput="sonAdimiKontrolEt()">
                <small>Öğrenci (%15 İnd.)</small>
            </div>
            <div class="kisi-kutu">
                <input type="number" id="cocuk" value="0" min="0" oninput="sonAdimiKontrolEt()">
                <small>Çocuk (0-6 Yaş)</small>
            </div>
        </div>
    </div>

    <div class="adim-kutusu" id="adim-4" style="display: none;">
        <label>4. Şehre Özel Aktiviteler & Ekstralar</label>
        <div class="form-group" id="aktiviteAlani"></div>

        <div class="form-group promo-kutusu">
            <label>🎫 Promosyon Kodu</label>
            <input type="text" id="promoKod" placeholder="Kodunuzu buraya girin...">
            <span class="promo-bilgi">🎄 Yılbaşına özel 'KB10' kodu ile %10 İndirim!</span>
        </div>

        <button onclick="hesapla()">Teklifi Hesapla</button>
        <div id="sonuc"></div>
    </div>
</div>

<script>
    const bul = (id) => document.getElementById(id);

    function sehirDegisikligiYap() {
        const secilenKod = bul("sehir").value;
        if(secilenKod === "") return; 

        const sehirVerisi = sehirler[secilenKod];
        document.body.style.backgroundImage = `url('${sehirVerisi.resim}')`;
        aktiviteleriDoldur(sehirVerisi);
        
        bul("adim-2").style.display = "block";
    }

    function adim3Ac() {
        bul("adim-3").style.display = "block";
        sonAdimiKontrolEt(); 
    }

    function sonAdimiKontrolEt() {
        const yetiskin = Number(bul("yetiskin").value);
        const ogrenci = Number(bul("ogrenci").value);
        
        if (yetiskin + ogrenci > 0) {
            bul("adim-4").style.display = "block";
        } else {
            bul("adim-4").style.display = "none";
        }
    }

    const sehirler = {
        monaco: { 
            baslangic: 500, ekstra: 180, isim: "Monaco", resim: "monaco.jpg",
            aktiviteler: [{ id: "akt1", isim: "F1 Pisti Turu", fiyat: 150 }, { id: "akt2", isim: "Casino Girişi", fiyat: 50 }]
        },
        amsterdam: { 
            baslangic: 450, ekstra: 150, isim: "Amsterdam", resim: "amsterdam.jpg",
            aktiviteler: [{ id: "akt1", isim: "Kanal Turu", fiyat: 30 }, { id: "akt2", isim: "Van Gogh Müzesi", fiyat: 25 }]
        },
        paris: { 
            baslangic: 450, ekstra: 150, isim: "Paris", resim: "paris.jpg",
            aktiviteler: [{ id: "akt1", isim: "Disneyland Bileti", fiyat: 120 }, { id: "akt2", isim: "Eyfel Kulesi Zirve", fiyat: 40 }]
        },
        barcelona: { 
            baslangic: 450, ekstra: 150, isim: "Barselona", resim: "barcelona.jpg",
            aktiviteler: [{ id: "akt1", isim: "Sagrada Familia Turu", fiyat: 35 }, { id: "akt2", isim: "Camp Nou Maç Bileti", fiyat: 90 }]
        },
        milano: { 
            baslangic: 400, ekstra: 140, isim: "Milano", resim: "milano.jpg",
            aktiviteler: [{ id: "akt1", isim: "Duomo Katedrali", fiyat: 20 }, { id: "akt2", isim: "Moda Turu", fiyat: 60 }]
        },
        dusseldorf: { 
            baslangic: 350, ekstra: 120, isim: "Düsseldorf", resim: "dusseldorf.jpg",
            aktiviteler: [{ id: "akt1", isim: "Ren Nehri Turu", fiyat: 25 }, { id: "akt2", isim: "Altstadt Birahane Turu", fiyat: 40 }]
        },
        mykonos: { 
            baslangic: 350, ekstra: 120, isim: "Mykonos", resim: "mykonos.jpg",
            aktiviteler: [{ id: "akt1", isim: "Tekne Turu", fiyat: 80 }, { id: "akt2", isim: "Beach Club Girişi", fiyat: 100 }]
        }
    };

    function aktiviteleriDoldur(sehirVerisi) {
        const kutu = bul("aktiviteAlani");
        kutu.innerHTML = ""; 

        kutu.innerHTML += `
            <label class="ekstra-secenek">
                <input type="checkbox" id="vipTransfer" value="40">
                <span>🚕 VIP Transfer Hizmeti (+40€ / kişi)</span>
            </label>
        `;

        sehirVerisi.aktiviteler.forEach(akt => {
            kutu.innerHTML += `
                <label class="ekstra-secenek">
                    <input type="checkbox" class="dinamik-aktivite" value="${akt.fiyat}" data-isim="${akt.isim}">
                    <span>🎟️ ${akt.isim} (+${akt.fiyat}€ / kişi)</span>
                </label>
            `;
        });
    }

    function hesapla() {
        const secilenSehirKod = bul("sehir").value;
        const geceSayisi = Number(bul("gece").value);
        const yetiskinSayisi = Number(bul("yetiskin").value);
        const ogrenciSayisi = Number(bul("ogrenci").value);
        const cocukSayisi = Number(bul("cocuk").value);
  
        const paketSecimi = document.querySelector('input[name="paket"]:checked');
        const secilenPaket = paketSecimi ? paketSecimi.value : "ekonomik";

        const vipSeciliMi = bul("vipTransfer").checked; 
        const girilenKod = bul("promoKod").value.trim().toUpperCase();

        if (geceSayisi < 1 || (yetiskinSayisi + ogrenciSayisi) < 1) {
            alert("Lütfen en az 1 gece ve 1 ücretli kişi giriniz!");
            return;
        }

        const toplamKisi = yetiskinSayisi + ogrenciSayisi + cocukSayisi;
        const odemeYapanKisi = yetiskinSayisi + ogrenciSayisi;

        const sehirVerisi = sehirler[secilenSehirKod];
        
        let kisiBasiMaliyet = sehirVerisi.baslangic + ((geceSayisi - 1) * sehirVerisi.ekstra);
        let yetiskinTutar = yetiskinSayisi * kisiBasiMaliyet;
        let ogrenciTutar = ogrenciSayisi * (kisiBasiMaliyet * 0.85); 
        let genelToplam = yetiskinTutar + ogrenciTutar; 

        let paketEtiketiHTML = "";
        if (secilenPaket === "luks") {
            genelToplam = genelToplam * 1.30; 
            paketEtiketiHTML = `<span class="paket-etiketi etiket-luks">💎 LÜKS PAKET</span>`;
        } else {
            paketEtiketiHTML = `<span class="paket-etiketi etiket-eko">✔️ EKONOMİK PAKET</span>`;
        }

        let ekstralarHTML = "";
        
        if (vipSeciliMi) {
            const transferTutari = 40 * odemeYapanKisi;
            genelToplam += transferTutari;
            ekstralarHTML += `🚕 VIP Transfer: ${transferTutari.toFixed(2)}€<br>`;
        }

        const seciliAktiviteler = document.querySelectorAll('.dinamik-aktivite:checked');
        seciliAktiviteler.forEach(kutu => {
            const birimFiyat = Number(kutu.value);
            const isim = kutu.getAttribute("data-isim");
            
            const toplamAktiviteFiyati = birimFiyat * odemeYapanKisi;
            genelToplam += toplamAktiviteFiyati;
            ekstralarHTML += `🎟️ ${isim}: ${toplamAktiviteFiyati.toFixed(2)}€<br>`;
        });

        let indirimHTML = "";
        if (girilenKod === "KB10") {
            const indirimTutari = genelToplam * 0.10; 
            genelToplam = genelToplam - indirimTutari; 
            indirimHTML = `<div style="color: #d35400; font-weight:bold; margin-top:5px;">🎉 TEBRİKLER! KB10 Kodu İle %10 İndirim Uygulandı (-${indirimTutari.toFixed(2)}€)</div>`;
        }

        const sonucDiv = bul("sonuc");
        sonucDiv.style.display = "block";
        sonucDiv.innerHTML = `
            <div class="sonuc-baslik">${sehirVerisi.isim} Rezervasyonu Hazır!</div>
            ${paketEtiketiHTML}
            <div class="fiyat-detay">
                🗓️ <strong>${geceSayisi} Gece</strong> Konaklama<br>
                👥 <strong>Toplam ${toplamKisi} Misafir</strong><br>
                <hr style="border:0; border-top:1px solid #ccc; margin:5px 0;">
                <strong>Ekstralar:</strong><br>
                ${ekstralarHTML || "Ekstra hizmet seçilmedi.<br>"}
                ${indirimHTML}
            </div>
            <div class="toplam-fiyat">Toplam: ${genelToplam.toFixed(2)} Euro</div>
        `;
    }
</script>
</body>
</html>