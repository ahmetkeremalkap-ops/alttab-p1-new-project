# DEVLOG

Bu dosya, bu projede yapılan her işi **ne yapıldı / neden yapıldı / nasıl çözüldü**
formatında kaydeder. En altta kronolojik kayıtlar vardır.

## Ortam hazırlığı (2026-12-19)

**Ne yapıldı:** Projeyi yerelde çalışır hale getirdik; Vikunja MCP entegrasyonunu onardık.

**Neden:** Board görevleri Vikunja'da duruyordu ve makinede Node.js kurulu değildi;
MCP sunucusu `npx` bulamadığı için başlayamıyordu.

**Nasıl çözüldü:**
- Node.js v26.15.1 resmi tarball'dan `~/.local/node/` altına kuruldu.
- `node`, `npm`, `npx` `~/.codeium/windsurf/bin/` içine symlink'lendi
  (Devin agent'ının PATH'inde ilk sırada olan, yazılabilir tek dizin buydu).
- `vikunja` MCP sunucusu bu sayede bağlandı (52 tool).
- `vikunja1` sunucusunun plugin cache'indeki `.mcp.json`'una eksik
  `VIKUNJA_URL`/`VIKUNJA_API_TOKEN` env'leri eklendi — oturum konfigü bellekte
  tuttuğu için ancak yeni sohbette aktif olur.
- `npm install` + `npm run seed` (5 etkinlik, 40 kayıt) + `npm run dev` →
  http://localhost:3000 çalışıyor.

## Görev kayıtları

### #337 — Kontenjan dolu mesajını netleştir ✅ (commit `5530518`)

**Ne yapıldı:** `"Kontenjan doldu."` mesajı `"Bu etkinliğin kontenjanı doldu, yeni
kayıt alınamıyor."` olarak değiştirildi.

**Neden:** Kısa mesaj, kaydın neden alınmadığını açıklamıyordu.

**Nasıl çözüldü:** Metin `services.ts`'te `CAPACITY_FULL_MESSAGE` sabitine alındı;
çakışma hatası ve dolu-etkinlik sayfa bildirimi aynı sabiti kullanıyor, böylece
form/API/sayfa arasında metin farkı oluşamaz. Test beklentileri güncellendi.
51/51 test, lint, typecheck yeşil; canlıda sayfa ve API çıktısı doğrulandı.

### #333 — Geçmiş tarihli etkinlik oluşturulamasın ✅ (commit `9cd42e1`)

**Ne yapıldı:** Etkinlik tarihi bugünden önceyse `"Etkinlik tarihi bugünden önce
olamaz."` hatası dönüyor.

**Neden:** Yanlışlıkla geçmiş tarihle etkinlik açılabiliyor ve kayıt alınıyordu.

**Nasıl çözüldü:** Kural `validation.ts`'e eklendi (tarih geçerliyse `date < today`
kontrolü). `validateEvent` ve `createEvent` isteğe bağlı `today` parametresi alıyor;
varsayılan `currentDate()` yerel tarihi üretir, testler sabit "bugün" geçebilir.
Tarih karşılaştırması ISO `YYYY-MM-DD` dizge sıralamasıyla yapılıyor.
5 yeni test eklendi; 56/56 test, lint, typecheck yeşil; canlı API doğrulandı.
