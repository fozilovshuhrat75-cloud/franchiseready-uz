window.NK = {
  cats: [
    { id: 'all', name: 'Hammasi' },
    { id: 'dress', name: "Ko'ylaklar" },
    { id: 'abaya', name: 'Abayalar' },
    { id: 'outer', name: 'Ustki kiyim' },
    { id: 'top', name: 'Bluzkalar' },
    { id: 'skirt', name: 'Yubkalar' }
  ],
  // narxlar namunaviy — haqiqiy narxlar bilan almashtiriladi
  products: [
    { id: 'terra', name: "Terra ko'ylagi", cat: 'dress', group: 'dress', price: 589000, old: 0, badge: 'Yangi', color: '#a8443a', colorName: 'Terrakota', fabric: 'Krep', comp: '70% viskoza, 30% poliester', desc: "Belbog'li maksi ko'ylak, yumshoq tushadigan krep matodan. Bel qismi oltin toqali kamar bilan ta'kidlangan, yeng uchi manjetli." },
    { id: 'bahor', name: "Bahor gulli ko'ylak", cat: 'dress', group: 'dress', price: 649000, old: 790000, badge: '-18%', color: '#f6ecd8', colorName: 'Qaymoq gulli', fabric: 'Krep', comp: '100% viskoza', desc: "Mayda gulli naqshli yengil ko'ylak. Terrakota, oltin va shalfey ranglaridagi gullar brend palitrasiga mos tanlangan." },
    { id: 'zaytun', name: "Zaytun ko'ylak", cat: 'dress', group: 'dress', price: 559000, old: 0, badge: '', color: '#3e4535', colorName: "To'q zaytun", fabric: 'Krep', comp: '65% viskoza, 35% poliester', desc: "Chuqur zaytun rangdagi maksi ko'ylak, old qismida oltin tugmalar. Ofis va kechki tadbirlar uchun." },
    { id: 'shalfey', name: "Shalfey shoyi ko'ylak", cat: 'dress', group: 'dress', price: 699000, old: 0, badge: '2 ta qoldi', color: '#8e9a7e', colorName: 'Shalfey', fabric: 'Shoyi', comp: '100% tabiiy shoyi', desc: "Tabiiy shoyidan, yorug'likda tovlanadigan shalfey rang. Bayram va to'ylar uchun nafis tanlov." },
    { id: 'shokolad', name: 'Shokolad abaya', cat: 'abaya', group: 'abaya', price: 790000, old: 0, badge: 'Yangi', color: '#492013', colorName: 'Shokolad', fabric: 'Krep', comp: '100% poliester krep', desc: "Brendning asosiy shokolad rangida, old qismi va yeng uchlari oltin rang kashta bilan bezatilgan erkin bichimli abaya." },
    { id: 'tun', name: 'Tun abaya', cat: 'abaya', group: 'abaya', price: 820000, old: 0, badge: '', color: '#1d1715', colorName: 'Qora', fabric: 'Krep', comp: '100% poliester krep', desc: "Qora abaya, qaymoq rang kashta bilan. Har kuni kiyish uchun qulay, burishmaydigan mato." },
    { id: 'qaymoq', name: 'Qaymoq abaya', cat: 'abaya', group: 'abaya', price: 790000, old: 890000, badge: '-11%', color: '#efe3cc', colorName: 'Qaymoq', fabric: 'Krep', comp: '100% poliester krep', desc: "Yorug' qaymoq rangli abaya, oltin kashta bilan. Yoz va bahor kunlari uchun." },
    { id: 'karamel', name: 'Karamel trench', cat: 'outer', group: 'trench', price: 1190000, old: 0, badge: 'Xit', color: '#c49a6c', colorName: 'Karamel', fabric: 'Gabardin', comp: '60% paxta, 40% poliester', desc: "Klassik ikki qatorli trench, belbog' va yelka qopqoqlari bilan. Shamol o'tkazmaydigan gabardin." },
    { id: 'kakao', name: 'Kakao trench', cat: 'outer', group: 'trench', price: 1250000, old: 0, badge: '', color: '#5a3222', colorName: 'Kakao', fabric: 'Gabardin', comp: '60% paxta, 40% poliester', desc: "To'q kakao rangidagi uzun trench. Kuz-qish mavsumining asosiy kiyimi." },
    { id: 'yumshoq', name: 'Yumshoq kardigan', cat: 'outer', group: 'cardigan', price: 459000, old: 0, badge: '', color: '#efe2c8', colorName: 'Sut', fabric: "Trikotaj", comp: '50% jun, 50% akril', desc: "Qo'lda to'qilgandek tuyuladigan kardigan, oltin tugmalar bilan. Ko'ylak va abaya ustidan kiyiladi." },
    { id: 'sut', name: 'Sut shoyi bluzka', cat: 'top', group: 'blouse', price: 389000, old: 0, badge: 'Yangi', color: '#fbf3e2', colorName: 'Sut', fabric: 'Shoyi', comp: '100% shoyi atlas', desc: "Yoqasi bog'ichli shoyi bluzka, mayda oltin tugmalar bilan." },
    { id: 'oltin', name: 'Oltin bluzka', cat: 'top', group: 'blouse', price: 389000, old: 0, badge: '', color: '#dea06e', colorName: 'Oltin', fabric: 'Shoyi', comp: '100% shoyi atlas', desc: "Brendning oltin rangida tovlanadigan bluzka. Shokolad yubka bilan ayniqsa chiroyli." },
    { id: 'plise', name: 'Plise yubka · shalfey', cat: 'skirt', group: 'skirt', price: 349000, old: 0, badge: '', color: '#8e9a7e', colorName: 'Shalfey', fabric: 'Krep', comp: '100% poliester', desc: "Uzun plise yubka, rezinkali bel. Yurganda chiroyli tebranadi." },
    { id: 'asal', name: 'Plise yubka · asal', cat: 'skirt', group: 'skirt', price: 349000, old: 0, badge: 'Xit', color: '#dea06e', colorName: 'Asal', fabric: 'Krep', comp: '100% poliester', desc: "Asal rangidagi plise yubka. Sut bluzka va karamel trench bilan to'liq obraz." },
    { id: 'qahva', name: 'Plise yubka · qahva', cat: 'skirt', group: 'skirt', price: 349000, old: 399000, badge: '-13%', color: '#492013', colorName: 'Qahva', fabric: 'Krep', comp: '100% poliester', desc: "To'q qahva rangli plise yubka, har qanday bluzka bilan mos." }
  ],
  look: ['karamel', 'sut', 'asal'],
  spin: ['asal', 'bahor', 'kakao', 'karamel', 'oltin', 'plise', 'qahva', 'qaymoq', 'shalfey', 'shokolad', 'sut', 'terra', 'tun', 'yumshoq', 'zaytun'],
  zones: [
    { id: 'kassa', name: 'Kassa va logo devori', text: "Yong'oq reykalar, oq to'lqinli peshtaxta va yoritilgan logotip.", ch: 1 },
    { id: 'zal', name: 'Ayollar kiyimlari zali', text: "Oq marmar pol, trek chiroqlar va yoritilgan oltin ramkali tokchalar.", ch: 0 },
    { id: 'fasl', name: 'Fasl zonasi', text: "Mavsum kolleksiyasi aylana podiumda: kuz ranglari va manekenlar.", ch: 2 },
    { id: 'kolleksiya', name: 'Kolleksiya devori', text: "Ko'ylak, abaya, trench va bluzkalar ranglar bo'yicha terilgan.", ch: 3 },
    { id: 'kiyinish', name: 'Kiyinish xonalari', text: "To'rtta keng kabina, yumshoq yorug'lik va bukle o'rindiqlar.", ch: 4 },
    { id: 'foto', name: 'Foto zona', text: "Oltin ramkali yoritilgan oyna: suratga tushing va bizni belgilang.", ch: 5 }
  ],
  chapters: [
    { key: 'Kirish', name: 'Kirish', text: "Yorug' vitrina va ochiq zal" },
    { key: 'Kassa', name: 'Kassa', text: "Logo devori, Click · Payme · Uzum · naqd" },
    { key: 'Fasl zonasi', name: 'Fasl zonasi', text: 'Kuz kolleksiyasi podiumda' },
    { key: 'Kolleksiya devori', name: 'Kolleksiya devori', text: "Yoritilgan oltin tokchalar" },
    { key: 'Kiyinish xonalari', name: 'Kiyinish xonalari', text: "Sinab ko'ring, keyin tanlang" },
    { key: 'Foto zona', name: 'Foto zona', text: 'Nafislik shu yerdan boshlanadi' }
  ],
  info: {
    kassa: { name: 'Kassa', text: "To'lov: Click, Payme, Uzum, naqd. Sovg'a qadoqlash bepul." },
    foto: { name: 'Foto zona', text: "Oynada suratga tushing va @nikoza.uz ni belgilang." },
    fitting: { name: 'Kiyinish xonalari', text: "4 ta kabina. Bir vaqtda 5 tagacha kiyim olib kirish mumkin." }
  }
};
