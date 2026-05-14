//burada sözler ayrı bir dizinde tutulur ve saklanır
const suggestion = [
    "Bugün en az 15 dakika kitap oku.",
    "Yeni bir şey öğrenmek için YouTube'da eğitim videosu izle.",
    "Kısa bir yürüyüşe çık ve zihnini temizle.",
    "Sevdiğin bir kişiye minnettar olduğunu söyle.",
    "Telefonunu 1 saatliğine sessize al, sadece kendine zaman ayır.",
    "Ertelediğin küçük bir işi bugün tamamla.",
    "Bir hedefini yaz ve bu hafta adım at.",
    "Aynaya bakıp kendine olumlu bir şey söyle.",
    "Su içmeyi unutma! Hemen bir bardak iç.",
    "Yeni bir müzik türü keşfet ve bir şarkı dinle.",
    "Bugün sosyal medyada 30 dakika daha az vakit geçir.",
    "Geçmiş başarılarını hatırla ve kendinle gurur duy.",
    "Günün sonunda 3 güzel şey yaz.",
    "İçten bir gülümseme ile birine selam ver.",
    "Bugün şikayet etmeden geçirmeyi dene.",
    "Başlamak için mükemmel olman gerekmez, ama mükemmel olmak için başlaman gerekir.",
    "Bugün yapmadığın şey, yarının pişmanlığı olabilir.",
    "Vazgeçtiğin an değil, pes etmediğin an kazanırsın.",
    "Zor zamanlar, güçlü insanlar yaratır.",
    "Herkes konuşur, kazananlar harekete geçer.",
    "Bahane değil, sonuç üret.",
    "Kendine inan, çünkü başka kimse senin yerine savaşamaz."
]

function generateSuggestions() {
    const randomIndex = Math.floor(Math.random() * suggestion.length);
    document.getElementById("suggestionBox").innerText = suggestion[randomIndex];
}