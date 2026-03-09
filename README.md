# 🎮 NEXUS — AI Game Builder

AI-powered HTML5 game generator built with Claude AI. Describe a game idea → get a playable game instantly.

---

## 📁 Structure

```
nexus-game-builder/
├── api/
│   └── generate.js     ← Serverless function (handles Anthropic API securely)
├── public/
│   └── index.html      ← Frontend UI
├── vercel.json         ← Vercel routing config
└── README.md
```

---

## 🚀 Deploy ke Vercel (Step by Step)

### 1. Buat akun Vercel
Daftar gratis di https://vercel.com

### 2. Install Vercel CLI
```bash
npm install -g vercel
```

### 3. Dapatkan Anthropic API Key
- Daftar di https://console.anthropic.com
- Masuk ke **API Keys** → **Create Key**
- Copy API key kamu (format: `sk-ant-...`)

### 4. Upload project ke GitHub (opsional tapi direkomendasikan)
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/nexus-game-builder.git
git push -u origin main
```

### 5. Deploy ke Vercel

**Via CLI:**
```bash
cd nexus-game-builder
vercel
```
Ikuti instruksi, pilih defaults semua.

**Via GitHub (lebih mudah):**
- Buka https://vercel.com/new
- Import repo GitHub kamu
- Klik Deploy

### 6. ⚠️ WAJIB: Set Environment Variable

Setelah deploy, masuk ke:
**Vercel Dashboard → Project → Settings → Environment Variables**

Tambahkan:
```
Name:  ANTHROPIC_API_KEY
Value: sk-ant-xxxxxxxxxxxxxxxxxxxxxxxx  (API key kamu)
```

Klik **Save**, lalu **Redeploy** project.

---

## ✅ Selesai!

Akses URL Vercel kamu (contoh: `https://nexus-game-builder.vercel.app`)

---

## 💡 Cara Pakai

1. Pilih **Game Type** (Arcade, Platformer, dll.)
2. Ketik deskripsi game kamu
3. Pilih opsi (Sounds, Scoreboard, Mobile Controls)
4. Klik **⚡ GENERATE GAME**
5. Game langsung muncul dan bisa dimainkan!
6. Klik **↓ EXPORT** untuk download file `.html`-nya

---

## 🔧 Troubleshooting

| Error | Solusi |
|-------|--------|
| `401 Unauthorized` | API key belum diset di Vercel env variables |
| `500 Server Error` | Cek Vercel function logs di dashboard |
| Game tidak muncul | Coba klik Reload di frame header |

---

## 💰 Estimasi Biaya

- Vercel hosting: **GRATIS** (hobby plan)
- Anthropic API: ~$0.003 per game generated (Claude Sonnet)

---

Built with ❤️ using Claude AI by Anthropic
