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

<!-- Her görev tamamlandıkça buraya ekle -->
