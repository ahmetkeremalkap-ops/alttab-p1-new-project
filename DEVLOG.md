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

### #1415 — Tasarımı düzelt ✅ (commit'ler `829fc1f`, `8342d2d`, `7f6f818`)

**Ne yapıldı:** Arayüz yeni bir görsel kimlikle yeniden düzenlendi; iş 3 adımda,
her adım ayrı commit olarak yapıldı.

**Neden:** Açıklama kutusu stilsizdi, "İptal et" ile "Check-in yap" aynı mavi
butondu ve onay sormuyordu, doluluk listede görünmüyordu, detay sayfası tek
uzun kolondu ve mobilde katılımcı tablosu taşıyordu.

**Nasıl çözüldü:**

1. **Tasarım temeli:** `globals.css`'te renk/font değişkenleri (lacivert,
   yeşil, check-in sarısı), `next/font` ile Atkinson Hyperlegible (gövde) ve
   Bricolage Grotesque (başlık), `button--light`/`button--danger` türleri,
   `textarea` ve `:focus-visible` stilleri; yeni etkinlik formu panelde,
   404 sayfasına geri linki.
2. **Liste ve özet:** Ana sayfa tablo yerine tarih kutusu + doluluk çubuğu +
   `EventBadges` (Bugün / Dolu / Son N yer / Geçti). `SummaryCard` kayıtlı ve
   check-in yapanı tek `CapacityMeter` çubuğunda gösteriyor.
   `format.ts`'e `formatDateParts` ve `todayDate` eklendi.
3. **Detay sayfası:** Geri linki, iki kolon (kayıt formu + katılımcılar),
   `AttendeeList` tablodan listeye geçti (mobilde taşmıyor), check-in saati
   etiket olarak, iptal butonu `CancelButton` ile tehlike görünümünde ve
   `window.confirm` onayı soruyor.

- İş kuralı, SQL ve API'ye dokunulmadı. 68/68 test, lint, typecheck, build
  yeşil; 1280px ve 375px'te ekran kontrolü yapıldı.
- Not: Fontlar build sırasında Google Fonts'tan indirilir (internet gerekir).

### #337 — Kontenjan dolu mesajını netleştir ✅ (commit `5530518`)

**Ne yapıldı:** `"Kontenjan doldu."` mesajı `"Bu etkinliğin kontenjanı doldu, yeni
kayıt alınamıyor."` olarak değiştirildi.

**Neden:** Kısa mesaj, kaydın neden alınmadığını açıklamıyordu.

**Nasıl çözüldü:** Metin `services.ts`'te `CAPACITY_FULL_MESSAGE` sabitine alındı;
çakışma hatası ve dolu-etkinlik sayfa bildirimi aynı sabiti kullanıyor, böylece
form/API/sayfa arasında metin farkı oluşamaz. Test beklentileri güncellendi.
51/51 test, lint, typecheck yeşil; canlıda sayfa ve API çıktısı doğrulandı.

### #328 — Etkinliğe açıklama alanı ekle ✅ (commit `b4ede18`)

**Ne yapıldı:** Etkinliğe isteğe bağlı `description` alanı eklendi (en fazla 500
karakter): form, detay sayfası, API, DB şeması ve seed verisi.

**Neden:** Katılımcılar etkinliğin içeriğini göremiyordu; sayfada yalnız başlık,
tarih ve yer vardı.

**Nasıl çözüldü:**

- `events` tablosuna `description TEXT NOT NULL DEFAULT ''` eklendi. Mevcut
  `data/app.db`'de kolon olmadığı için `getDb`'ye küçük bir `migrate()` eklendi:
  `PRAGMA table_info` ile kolon yoksa `ALTER TABLE ... ADD COLUMN` çalışır.
- `validateEvent` açıklamayı trim'leyip 500 karakterle sınırlıyor; hata:
  `"Açıklama en fazla 500 karakter olabilir."`
- Form'da `<textarea>`, sayfada `description !== ""` ise paragraf.
- Yan etki düzeltmesi: `seed.ts`'in `dateAfterDays` hesabı UTC'den yerel saate
  çekildi; #333 sonrası gece yarısı-geçiş diliminde "bugünkü" örnek etkinlik
  geçmiş sayılıp reddedilirdi.
- 5 yeni test; 61/61 test, lint, typecheck, build yeşil; canlıda migration,
  form ve API doğrulandı.

### #322 — Kayıt iptali ✅ (commit'ler `58fb3fa`, `8a5085d`, `e92abaa`)

**Ne yapıldı:** Task kural gereği önce board'da 3 alt task'a bölündü
(#1386, #1387, #1388 — hepsi `feature`+`p1` etiketli), sonra sırayla yapıldı.

**Neden:** Katılımcı gelemeyince kayıt silinemiyor ve kontenjan açılmıyordu.

**Nasıl çözüldü:**

1. **İş kuralı + repository:** `cancelRegistration` — olmayan kayıtta
   `not_found "Kayıt bulunamadı."`, check-in yapılmışta
   `conflict "Check-in yapılmış kayıt iptal edilemez."`, aksi halde kalıcı
   silme (`deleteRegistration`). Özet sayıları otomatik güncelleniyor.
2. **API:** `DELETE /api/registrations/[id]` — mevcut `toResponse` haritasıyla
   200/404/409 ve `{ "errors": [...] }` biçimi.
3. **UI:** `cancelRegistrationAction` server action + `AttendeeList`'e İptal
   kolonu; buton yalnız check-in yapılmamış satırlarda.

- 7 yeni test; 68/68 test, lint, typecheck, build yeşil; canlıda 200/404/409
  akışları ve sayfadaki buton doğrulandı.
- README API tablosuna DELETE satırı eklendi.
- Not: `gh` CLI olmadığı için alt task'lar ayrı PR yerine ayrı commit olarak
  hazırlandı; PR'lar push + GitHub üzerinden açılabilir.

### #333 — Geçmiş tarihli etkinlik oluşturulamasın ✅ (commit `9cd42e1`)

**Ne yapıldı:** Etkinlik tarihi bugünden önceyse `"Etkinlik tarihi bugünden önce
olamaz."` hatası dönüyor.

**Neden:** Yanlışlıkla geçmiş tarihle etkinlik açılabiliyor ve kayıt alınıyordu.

**Nasıl çözüldü:** Kural `validation.ts`'e eklendi (tarih geçerliyse `date < today`
kontrolü). `validateEvent` ve `createEvent` isteğe bağlı `today` parametresi alıyor;
varsayılan `currentDate()` yerel tarihi üretir, testler sabit "bugün" geçebilir.
Tarih karşılaştırması ISO `YYYY-MM-DD` dizge sıralamasıyla yapılıyor.
5 yeni test eklendi; 56/56 test, lint, typecheck yeşil; canlı API doğrulandı.

## Backlog — yapılabilir işler listesi (2026-12-19, kod incelemesine dayalı)

### Veri bütünlüğü ve iş kuralları

- `PRAGMA foreign_keys = ON` aç: `registrations.event_id` FK tanımlı ama
  SQLite'ta kapalı — ileride etkinlik silinirse yetim kayıt kalır. (`db.ts`)
- Kontenjan yarış durumu: `registerAttendee` kontrol + insert'ü transaction'a
  al (`better-sqlite3` `db.transaction`). (`services.ts`)
- Aynı e-postayla aynı etkinliğe çift kayıt engeli (conflict hatası).
- Check-in geri alma (undo) ucu ve butonu.
- Etkinlik düzenleme (`PATCH /api/events/[id]` + form) ve etkinlik silme
  (kayıtlarla birlikte cascade kararı).
- İptal geçmişi: kalıcı silme yerine `cancelled_at` soft-delete / audit tablosu.
- Kontenjan dolunca bekleme listesi (waitlist) ve sıra gelince otomatik kayıt.

### Doğrulama

- E-postayı normalize et (küçük harf, trim) ve etkinlik bazında tekil tut.
- Başlık/yer için maksimum uzunluk; tarih için üst sınır (örn. 2 yıl).
- `Number(id)` → NaN veren API yollarında 400 dön (şu an 404'e düşüyor).

### API / mimari

- `GET /api/events` için sayfalama ve `past`/`upcoming` filtresi.
- `GET /api/registrations/[id]` tek kayıt ucu.
- Doğrulamaları Zod (veya benzeri) şemaya taşı — P3 board'unda benzer iş var.
- Server action'larda yutulan hatalar: `checkInAction` ve
  `cancelRegistrationAction` servis sonucunu yok sayıyor; başarısız işlemde
  kullanıcı hiçbir şey görmüyor. (`actions.ts`)
- `DELETE` ucu 200 + `null` yerine 204 dönebilir (HTTP semantiği).

### Güvenlik

- Kimlik doğrulama yok: herkes kayıt/iptal/check-in yapabiliyor — en azından
  organizatör işlemleri için basit bir koruma.
- Kayıt formuna spam koruması (rate limit veya honeypot).

### UI / UX

- İptal butonuna onay diyaloğu (yanlış tıklama geri alınamaz silme yapıyor).
- Doluluk çubuğu / yüzde göstergesi (özet kartında ve listede).
- Etkinlik listesinde arama + geçmiş/gelecek ayrımı.
- Tarih inputuna `min="bugün"` attribute (istemci taraflı erken uyarı).
- Katılımcı listesinde arama ve CSV dışa aktarım.

### Veritabanı / altyapı

- Migration'ları tablo tabanlı hale getir (`schema_migrations` tablosu; şu an
  `db.ts`'de tek ad-hoc `migrate()` var).
- `events.date` indexi ve `PRAGMA journal_mode = WAL`.
- Yedekleme/dışa aktarım stratejisi (`data/app.db`).

### Test / kalite / dokümantasyon

- E2E testleri (Playwright) — UI tarafı hiç test edilmiyor.
- Coverage eşiği ve raporu.
- CI'da `npm run format -- --check` adımı (workflow'ta yok).
- `AGENTS.md` oluştur: katman kuralı, komutlar, mesaj-sabiti konvansiyonu.
