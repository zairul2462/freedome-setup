/* BM / EN switch for every page. BM is written in the pages; this swaps text to English
   when localStorage 'fa-lang' is 'en' and swaps back for 'bm'. */
(()=>{
const D={
'Freedome Arena event setup':'Freedome Arena event setup','Utama':'Home','Susun sendiri':'Build your own','Promosi':'Promotion',
'Susun atur ruang':'Space layout','Pereka susun atur':'Layout designer','Promosi Freedome VR 2026':'Freedome VR 2026 promotion',
'Susun atur ruang acara':'Event space layout',
'Dilukis ikut skala: setiap petak lantai = 1 m (3.3 ft). Manusia ikut ketinggian sebenar: dewasa 1.75 m (5.7 ft), kanak-kanak 1.2 m (3.9 ft).':'Drawn to scale: each floor square = 1 m (3.3 ft). People at real height: adult 1.75 m (5.7 ft), child 1.2 m (3.9 ft).',
'VR penuh':'Full VR','Realiti campuran':'Mixed reality','Pelan acara terkini':'Latest event plan','Pandangan atas':'Top view',
'Muat turun gambar':'Download image','Saiz':'Size','Kiraan':'Count','Ringkasan':'Summary','Ruang setiap permainan':'Space per game',
'jika semua dipasang':'if all are set up','Meja teknikal':'Tech tables','Meja':'Tables','Penghadang':'Barrier',
'3 meja kecil 3 × 3 ft (Moo-nvasion) + 4 meja 6 × 2 ft (meja teknikal)':'3 small 3 × 3 ft tables (Moo-nvasion) + 4 tables 6 × 2 ft (tech tables)',
'Kira-kira 23 m (75 ft) untuk GTT + 31 m (102 ft) untuk arena, tiang setiap 1.5 m (5 ft)':'About 23 m (75 ft) for GTT + 31 m (102 ft) for the arena, a post every 1.5 m (5 ft)',
'Soket':'Sockets','Meja laptop + 2 meja pengecas':'Laptop table + 2 charging tables','Lantai':'Floor',
'Rata, tiada tiang atau anak tangga dalam kawasan permainan':'Flat, no pillars or steps in the play area',
'Saiz kawasan meja teknikal dan panjang penghadang ialah cadangan.':'Tech table area size and barrier length are suggestions.',
'GTT · VR penuh':'GTT · Full VR','Umum':'General','Masuk':'Entry','Rata, kosong sepenuhnya':'Flat, fully empty','Tepi':'Edge',
'Penghadang tali, 1 pintu masuk':'Rope barrier, 1 entrance','Staf':'Staff','1 orang di tepi':'1 person at the side','Sesi':'Session',
'15 minit · 6 lokasi · BM / English':'15 minutes · 6 locations · BM / English',
'Pemain tidak nampak bilik sebenar: tiada apa-apa di dalam kawasan, tiada kabel atau perabot.':'Players cannot see the real room: nothing inside the area, no cables or furniture.',
'Laser Tag · Zombie · VR penuh':'Laser Tag · Zombie · Full VR','Arena pertempuran':'Battle arena','Rata, terbuka, tiada tiang':'Flat, open, no pillars',
'Penghadang sekeliling, 1 pintu masuk':'Barrier all round, 1 entrance','Permainan':'Games','Laser Tag dan Zombie berkongsi arena':'Laser Tag and Zombie share the arena',
'Team Battle / Deathmatch, min 4 pemain, 3 pusingan × 5 min':'Team Battle / Deathmatch, min 4 players, 3 rounds × 5 min',
'The Tower, 4 tingkat, hingga 4 pemain, 15–20 min':'The Tower, 4 floors, up to 4 players, 15–20 min',
'Pemain berlari dan berpusing: lantai mesti kosong. Dinding dan tempat berlindung hanya muncul dalam headset.':'Players run and turn: the floor must be empty. Walls and cover only appear in the headset.',
'Moo-nvasion · Realiti campuran':'Moo-nvasion · Mixed reality','Staf (di luar)':'Staff (outside)',
'3 (A, B, C), setiap satu 3 × 3 ft (0.91 m), tinggi 75 cm (2.5 ft)':'3 (A, B, C), each 3 × 3 ft (0.91 m), 75 cm (2.5 ft) high',
'Pemain':'Players','1 hingga 4 setiap meja, 3 tahap':'1 to 4 per table, 3 levels','Ruang':'Space',
'Kira-kira 1.5 m (5 ft) kosong sekeliling setiap meja':'About 1.5 m (5 ft) clear around each table',
'Permainan berlaku di atas meja. Cahaya yang cukup dan sekata membantu headset mengesan meja.':'The game plays on the table. Enough even light helps the headset find the table.',
'× 4 meja':'× 4 tables','6 × 2 ft (1.83 × 0.61 m) setiap satu':'6 × 2 ft (1.83 × 0.61 m) each',
'1 × Kaunter':'1 × Counter','Pendaftaran dan bayaran, di pintu masuk':'Registration and payment, at the entrance',
'1 × Laptop teknikal':'1 × Tech laptop','Komputer riba untuk mula dan pantau sesi, perlu soket':'Laptop to start and watch sessions, needs a socket',
'2 × Pengecas VR':'2 × VR chargers','Stesen pengecasan set kepala, perlu soket':'Headset charging station, needs a socket',
'6 × 2 ft (1.83 × 0.61 m), tinggi 75 cm (2.5 ft)':'6 × 2 ft (1.83 × 0.61 m), 75 cm (2.5 ft) high',
'Susun atur berbeza ikut dewan, jadi ini senarai meja yang perlu. Contoh letak ada dalam Pelan A dan B.':'Layouts differ by hall, so this is the list of tables needed. Example placement is in Plan A and B.',
'Spesifikasi teknikal':'Technical specification','Peralatan & sistem':'Equipment & systems','semua permainan':'all games','Set kepala':'Headset',
'Meta Quest 3, kandungan dimuatkan dalam peranti':'Meta Quest 3, content loaded on the device','Audio ruang terbina dalam set kepala':'Spatial audio built into the headset',
'Kawalan':'Control','Komputer riba untuk mula sesi dan pantau operasi':'Laptop to start sessions and watch operations','Pengecasan':'Charging',
'Stesen pengecasan berpusat untuk set kepala':'Central charging station for headsets','Kebersihan':'Hygiene',
'Penutup muka pakai buang dan lap pembasmi kuman':'Disposable face covers and sanitising wipes','Rangkaian':'Network',
'Satu Wi-Fi tempatan untuk semua peranti dan sistem kawalan':'One local Wi-Fi for all devices and the control system',
'Satu sistem kawalan untuk giliran sesi VR':'One control system for VR session queues',
'Cadangan pelan dan susun atur teknikal bagi saiz 15 m × 15 m (49 × 49 ft)':'Suggested plans and technical layouts for a 15 m × 15 m (49 × 49 ft) space',
'Pelan dewan A (cadangan)':'Hall plan A (suggested)','Pelan dewan B (cadangan)':'Hall plan B (suggested)','Ruang menunggu':'Waiting area','ruang menunggu':'waiting area','Menunggu':'Waiting',
'Laptop':'Laptop','Pengecas ×2':'Chargers ×2','Laluan pengunjung':'Visitor route','di depan kanan.':'at the front right.',
'Kaunter pendaftaran':'Registration counter','terus di sebelah pintu masuk.':'right next to the entrance.',
'Dari kaunter, ikut anak panah ke':'From the counter, follow the arrows to','(kiri) atau ke':'(left) or to','(belakang).':'(back).','(belakang kiri).':'(back left).',
'Giliran arena menunggu di':'The arena queue waits in the','depan pintu arena.':'in front of the arena door.',
'Giliran GTT menunggu di':'The GTT queue waits in the','sebelah pintu GTT.':'next to the GTT door.','Zon':'Zones',
'10 × 6 m (33 × 20 ft), penghadang, 1 pintu':'10 × 6 m (33 × 20 ft), barrier, 1 door','8 × 4 m (26 × 13 ft), 3 meja (A, B, C)':'8 × 4 m (26 × 13 ft), 3 tables (A, B, C)',
'1 meja 6 ft, di pintu masuk':'1 table 6 ft, at the entrance',
'4 × 5 m (13 × 16 ft) di belakang: laptop teknikal + 2 meja pengecas, dekat pintu arena':'4 × 5 m (13 × 16 ft) at the back: tech laptop + 2 charging tables, near the arena door',
'Arena VR 10 × 6 m (33 × 20 ft), Moo-nvasion dan meja acara muat dalam dewan 15 × 15 m (49 × 49 ft). GTT tiada dalam pelan ini.':'Arena VR 10 × 6 m (33 × 20 ft), Moo-nvasion and event tables fit in a 15 × 15 m (49 × 49 ft) hall. GTT is not in this plan.',
'6 × 6 m (20 × 20 ft), penghadang, pintu di sisi kanan':'6 × 6 m (20 × 20 ft), barrier, door on the right side',
'4 × 5 m (13 × 16 ft) di belakang kanan: laptop teknikal + 2 meja pengecas':'4 × 5 m (13 × 16 ft) at the back right: tech laptop + 2 charging tables',
'Dewan sama 15 × 15 m (49 × 49 ft) seperti Pelan A; hanya susunan booth di dalam berubah.':'Same 15 × 15 m (49 × 49 ft) hall as Plan A; only the booths inside change.',
'Pilih job lain':'Pick another job','Pelan acara':'Event plan','Paparan lukisan':'Drawing view',
'Pereka susun atur Freedome Arena':'Freedome Arena layout designer','Freedome · Susun sendiri':'Freedome · Build your own',
'Tetapkan saiz dewan, tambah barang, kemudian seret untuk susun. Saiz petak boleh tukar: 1 m atau 0.5 m (garis tebal setiap 5 m).':'Set the hall size, add items, then drag to arrange. Grid size can change: 1 m or 0.5 m (thick line every 5 m).',
'1. Saiz dewan':'1. Hall size','Lebar (':'Width (','Panjang (':'Length (','2. Tambah barang':'2. Add items','Giliran':'Queue',
'Pintu, TV & tanda':'Doors, TV & signs','Lain-lain':'Others','Arena VR penuh':'Full VR arena','Zon Moo-nvasion':'Moo-nvasion zone',
'Meja Moo-nvasion':'Moo-nvasion table','3. Barang dipilih':'3. Selected item',
'Klik barang untuk pilih. Ctrl+klik untuk tambah atau buang pilihan. Seret di ruang kosong (atau Shift+seret) untuk pilih dengan kotak.':'Click an item to select it. Ctrl+click to add or remove from the selection. Drag on empty space (or Shift+drag) to select with a box.',
'Nama':'Name','Putar (°)':'Rotate (°)','Putar 90°':'Rotate 90°','Salin':'Copy','Padam':'Delete','Semakan':'Check',
'Tiada masalah: semua barang dalam dewan dan tidak bertindih.':'No problems: all items are inside the hall and do not overlap.',
'Keluasan VR':'VR area','Meja 6 kaki':'6 ft table','Meja 3 kaki':'3 ft table','Tiang giliran':'Queue pole','Tali giliran':'Queue rope',
'Kerusi':'Chair','Jumlah barang':'Total items','Petak':'Grid','Contoh pelan…':'Example plans…','Contoh pelan':'Example plans',
'Pelan Laman Utama (terkini)':'Home page plan (latest)','Kosongkan':'Clear','Kod pelan':'Plan code','Simpan gambar':'Save image',
'Kemas kini Laman Utama':'Update Home page',
'Mod lukis laluan: klik titik pada grid; laluan ikut garis grid. Klik dua kali, Enter atau klik titik akhir sekali lagi untuk siap. Backspace = buang titik, Space = tukar arah selekoh, Esc = siap.':'Route drawing mode: click points on the grid; the route follows grid lines. Double-click, Enter or click the last point again to finish. Backspace = remove point, Space = flip the corner, Esc = finish.',
'Siap':'Done','Pengecas VR':'VR charger','Pintu arena':'Arena door','TV atas stand':'TV on stand','Pintasan papan kekunci':'Keyboard shortcuts',
'Klik':'Click','pilih satu':'select one','Ctrl + klik':'Ctrl + click','tambah / buang pilihan':'add / remove from selection',
'Seret ruang kosong':'Drag empty space','pilih dengan kotak':'select with a box','Shift + seret':'Shift + drag',
'kotak, walaupun di atas kawasan':'box, even on top of an area','pilih semua':'select all','buang pilihan':'clear selection',
'Anak panah':'Arrow keys','alih ikut snap':'move by snap','Shift + anak panah':'Shift + arrow keys','alih 1 m':'move 1 m',
'putar 90° / -90°':'rotate 90° / -90°','putar -15° / +15°':'rotate -15° / +15°','salin / potong / tampal':'copy / cut / paste',
'gandakan':'duplicate','padam':'delete',
'Bulatan oren di bucu = ubah saiz, bulatan di atas = putar (hanya bila satu barang dipilih). Pelan disimpan dalam pelayar ini sahaja; guna "Kod pelan" untuk kongsi.':'Orange circles at the corners = resize, circle on top = rotate (only when one item is selected). The plan is saved in this browser only; use "Plan code" to share.',
'Gambar pelan':'Plan image','Muat turun tidak dibenarkan di sini. Klik kanan pada gambar dan pilih':'Download is not allowed here. Right-click the image and choose',
'Simpan imej':'Save image',', atau tekan lama di telefon.':', or long-press on a phone.','Tutup':'Close',
'Pelan ini akan dipaparkan di Laman Utama. Job dan tarikh menjadi tajuknya. Perlu kata laluan admin.':'This plan will show on the Home page. The job and date become its title. Needs the admin password.',
'Tarikh':'Date','Kata laluan admin':'Admin password','Kemas kini':'Update',
'Salin kod ini untuk simpan atau hantar. Tampal kod lain di sini dan tekan Muat untuk buka pelan itu.':'Copy this code to keep or send. Paste another code here and press Load to open that plan.',
'Muat':'Load','Putar kiri 15°':'Rotate left 15°','Putar kanan 15°':'Rotate right 15°','Untuk admin sahaja':'Admin only',
'Pelan atas dewan, boleh disusun':'Top plan of the hall, can be arranged','Pandangan 3D isometrik dewan':'Isometric 3D view of the hall',
'Gambar pelan susun atur':'Layout plan image','Contoh: Karnival Sekolah SK Taman Melati':'Example: SK Taman Melati School Carnival',
'Risalah produk: pengenalan, spesifikasi teknikal dan poster setiap permainan. Klik mana-mana muka untuk besarkan.':'Product brochure: introduction, technical specification and a poster for each game. Click any page to enlarge.',
'Muat turun PDF (14 muka)':'Download PDF (14 pages)','Muka depan':'Cover','Pengenalan Freedome':'About Freedome',
'Potensi pengalaman imersif':'The potential of immersive experiences','Semua permainan':'All games','Laser Tag: pilih pertempuran':'Laser Tag: pick a battle',
'Tower Outbreak: 4 tingkat':'Tower Outbreak: 4 floors','Moo-nvasion: cara main':'Moo-nvasion: how to play','GTT: sorotan perjalanan':'GTT: journey highlights',
'Media sosial':'Social media','Muka risalah':'Brochure page','Muka sebelum':'Previous page','Muka seterusnya':'Next page',
'Belum ada pelan di Laman Utama.':'No plan on the Home page yet.','Kata laluan salah.':'Wrong password.','Kod disalin.':'Code copied.',
'Kod tidak sah. Pastikan seluruh kod ditampal.':'Invalid code. Make sure the whole code is pasted.','Menghantar…':'Sending…','Menyediakan…':'Preparing…',
'Pangkalan data belum disediakan (jalankan SQL persediaan).':'Database not set up yet (run the setup SQL).',
'Siap. Laman Utama sudah dikemas kini.':'Done. The Home page is updated.','Simpan dibatalkan.':'Save cancelled.',
'Tiada sambungan. Cuba lagi.':'No connection. Try again.','Tidak dapat buat gambar. Cuba lagi.':'Could not make the image. Try again.',
'Tidak dapat salin secara automatik: kod sudah dipilih, tekan Ctrl+C.':'Could not copy automatically: the code is selected, press Ctrl+C.',
'Kawasan':'Areas','BARU':'NEW','Selamat datang':'Welcome','Masukkan email anda untuk lihat pelan dan susun atur acara.':'Enter your email to see the event plans and layouts.','Masuk →':'Enter →',
'Email hanya digunakan untuk mengetahui siapa yang membuka pautan ini. Anda hanya ditanya sekali di peranti ini.':'Your email is only used to know who opened this link. You are only asked once on this device.',
'Sila masukkan email yang betul.':'Please enter a valid email.','nama@contoh.com':'name@example.com','Pengunjung':'Visitors','Senarai orang yang membuka pautan ini. Hanya untuk admin.':'People who opened this link. Admin only.',
'Lihat':'View','Muat turun CSV':'Download CSV','Memuatkan…':'Loading…','Pangkalan data belum disediakan (jalankan SQL Pengunjung).':'Database not set up yet (run the Pengunjung SQL).',
'orang':'people','lawatan':'visits','lawatan hari ini':'visits today','Setiap orang':'Each person','Lawatan':'Visits','Kali pertama':'First time','Terakhir':'Last','Tab':'Tab','Peranti':'Device','Semua lawatan':'All visits','Masa':'Time','Dari':'From','telefon':'phone','komputer':'computer','Tekan + untuk barang yang perlu ada tetapi tiada dalam pelan (contoh kerusi simpanan, soket tambahan).':'Press + for things that must be there but are not in the plan (e.g. spare chairs, extra sockets).',
'Barang lain, cth: Wayar':'Other item, e.g. Cable','Nama barang lain':'Other item name','Tambah':'Add','Kurang':'Less','Buang':'Remove','tambahan':'extra','Pelan acara lama':'Older event plan','Saiz standard setiap permainan':'Standard size for each game',
'Pelan sebenar untuk projek terbaru, disediakan oleh admin. Kad di bawah ialah saiz standard.':'The real plan for the newest project, made by the admin. The cards below are standard sizes.',
'Ini pelan projek lama. Pilih yang paling atas untuk pelan terkini.':'This is an older project plan. Pick the top one for the latest plan.','Laluan':'Routes','Teks':'Text'
};
/* phrases inside longer or changing text (sizes, names, messages) */
const P={
'Zon staf':'Staff zone','Arena VR penuh':'Full VR arena','Arena VR':'Arena VR','Pandangan atas':'Top view','Pandangan 3D':'3D view',
'Pelan lantai':'Floor plan','ikut skala':'to scale','kali':'by','Keluasan':'Area','petak':'square','Meja teknikal':'Tech table',
'Meja 6 kaki':'6 ft table','Meja 3 kaki':'3 ft table','Meja Moo-nvasion':'Moo-nvasion table','Meja':'Table',
'Ruang menunggu GTT':'GTT waiting area','Ruang menunggu':'Waiting area','keluar dari dewan':'is outside the hall',
'ada barang dalam kawasan VR':'item inside the VR area','kawasan VR bertindih':'VR areas overlap','bertindih':'overlap','dan':'and',
'barang dipilih: putar, salin atau padam semua sekali. Seret untuk alih bersama.':'items selected: rotate, copy or delete them all at once. Drag to move together.',
'Pintu masuk':'Entrance','Pintu keluar':'Exit','Pintu arena':'Arena door','Pintu GTT':'GTT door','Tiang giliran':'Queue pole','Tali giliran':'Queue rope',
'Barisan tiang + tali':'Pole + rope line','Kerusi':'Chair','Kaunter':'Counter','Laptop teknikal':'Tech laptop','Pengecas VR':'VR charger',
'Soket elektrik':'Power socket','Soket':'Socket','TV atas stand':'TV on stand','Anak panah lurus':'Straight arrow','Laluan anak panah (lukis)':'Arrow route (draw)',
'Zon Moo-nvasion':'Moo-nvasion zone','Dewasa':'Adult','Kanak-kanak':'Child','Ke arena':'To arena','ke arena':'to arena','Ke GTT':'To GTT','ke GTT':'to GTT',
'Ke Moo-nvasion':'To Moo-nvasion','ke meja':'to tables','Gambar disimpan:':'Image saved:','Laman Utama dikemas kini:':'Home page updated:',
'Dibuka:':'Opened:','Dewan':'Hall','Januari':'January','Februari':'February','Mac':'March','Mei':'May','Jun':'June','Julai':'July','Ogos':'August','Oktober':'October','Disember':'December','dalam pelan':'in plan','tambahan':'extra','Tidak berjaya':'Failed','Cuba lagi':'Try again','2 meja pengecas':'2 charging tables','Pengecas':'Charger','Staf':'Staff',
'Laser Tag: Team Battle':'Laser Tag: Team Battle','Muka depan':'Cover','Pengenalan Freedome':'About Freedome',
'Potensi pengalaman imersif':'The potential of immersive experiences','Spesifikasi teknikal':'Technical specification','Semua permainan':'All games',
'Laser Tag: pilih pertempuran':'Laser Tag: pick a battle','Tower Outbreak: 4 tingkat':'Tower Outbreak: 4 floors','Moo-nvasion: cara main':'Moo-nvasion: how to play',
'GTT: sorotan perjalanan':'GTT: journey highlights','Media sosial':'Social media'
};
const keys=Object.keys(P).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
const RE=new RegExp('(?<![\\w-])('+keys.join('|')+')(?![\\w-])','g');
const tr=s=>{const t=s.trim();if(!t)return s;const e=D[t]!=null?D[t]:t.replace(RE,m=>P[m]);return e===t?s:s.slice(0,s.indexOf(t[0]))+e+s.slice(s.lastIndexOf(t[t.length-1])+1);};
let lang=(()=>{try{return localStorage.getItem('fa-lang')||'bm'}catch(e){return 'bm'}})();
const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='bm')lang=q;
try{if(window.parent!==window&&window.parent.faLang)lang=window.parent.faLang.get();}catch(e){}
const orig=new WeakMap(),shown=new WeakMap(),ATTR=['placeholder','title','aria-label','alt'];
let busy=false;
function node(n){
  if(!orig.has(n)||shown.get(n)!==n.data)orig.set(n,n.data);
  const want=lang==='en'?tr(orig.get(n)):orig.get(n);
  if(n.data!==want)n.data=want;shown.set(n,n.data);
}
function attrs(el){
  for(const a of ATTR){if(!el.hasAttribute(a))continue;const k='_i18n_'+a,v=el.getAttribute(a);
    if(el[k]==null||el[k+'s']!==v)el[k]=v;const want=lang==='en'?tr(el[k]):el[k];if(v!==want)el.setAttribute(a,want);el[k+'s']=want;}
}
function apply(root){
  busy=true;root=root||document.documentElement;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>n.nodeType===1&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  if(root.nodeType===1)attrs(root);
  for(let n=w.nextNode();n;n=w.nextNode()){if(n.nodeType===3)node(n);else attrs(n);}
  document.documentElement.lang=lang==='en'?'en':'ms';
  mo.takeRecords();busy=false;
}
let queued=false;
const mo=new MutationObserver(()=>{if(busy||queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply();});});
function set(l){lang=l==='en'?'en':'bm';try{localStorage.setItem('fa-lang',lang)}catch(e){}apply();}
window.faLang={set,get:()=>lang,tr:s=>lang==='en'?tr(String(s)):s};
for(const f of ['alert','confirm','prompt']){const o=window[f].bind(window);window[f]=(m,...r)=>o(window.faLang.tr(m),...r);}
addEventListener('message',e=>{if(e.data&&e.data.faLang)set(e.data.faLang);});
addEventListener('storage',e=>{if(e.key==='fa-lang')set(e.newValue);});
const go=()=>{apply();mo.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});};
if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();
})();
