# 📰 Fake News Detection — Research Dashboard

Dashboard interaktif untuk penelitian deteksi berita palsu (fake news) berbasis transfer learning (BERT, RoBERTa, DeBERTa) dengan visualisasi hasil eksperimen dan playground analisis headline.

## ✨ Fitur

| Tab | Deskripsi |
|-----|-----------|
| **Overview** | Ringkasan metrik utama & arsitektur pipeline sistem |
| **In-Domain Results** | Kurva validation loss interaktif + tabel performa 4 model pada ISOT |
| **Domain Shift Analysis** | Visualisasi kesenjangan kosakata & penurunan performa lintas domain |
| **Continuation Training** | Konfigurasi grid search & perbandingan performa sebelum/sesudah TAPT |
| **Headline Playground** | Input judul berita → prediksi real-time + tokenisasi WordPiece |

## 🚀 Cara Menjalankan

### Prasyarat
- [Node.js](https://nodejs.org/) versi **18 atau lebih baru**
- npm (sudah termasuk dalam instalasi Node.js)

### Langkah

```bash
# 1. Clone atau download ZIP repo ini, lalu masuk ke folder
cd dashboard

# 2. Install dependensi (hanya perlu sekali)
npm install

# 3. Jalankan server development
npm run dev
```

Buka browser di **http://localhost:5173** ✅

> **Tidak perlu GPU, Python, atau file model (.pt)** — semua data hasil eksperimen sudah tertanam langsung di kode (rule-based simulation untuk Playground).

## 🛠️ Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [Lucide React](https://lucide.dev/) — icons
- Vanilla CSS (no Tailwind)

## 📁 Struktur Folder

```
dashboard/
├── src/
│   ├── App.jsx             # Root component + routing tab
│   ├── App.css             # Global styles
│   ├── components/
│   │   └── Sidebar.jsx     # Navigasi sidebar
│   └── tabs/
│       ├── OverviewTab.jsx
│       ├── InDomainTab.jsx
│       ├── CrossDomainTab.jsx
│       ├── ContinuationTab.jsx
│       └── PlaygroundTab.jsx
├── public/
├── index.html
├── package.json
└── vite.config.js
```

## 📊 Dataset yang Digunakan dalam Penelitian

- **Primary Dataset (ISOT)**: [Kaggle — ISOT Fake News Dataset](https://www.kaggle.com/datasets/csmalarkodi/isot-fake-news-dataset)
- **Secondary Dataset (WELFake)**: [Kaggle — WELFake](https://www.kaggle.com/datasets/saurabhshahane/fake-news-classification)

## 📝 Konteks Penelitian

Dashboard ini merupakan bagian dari Proyek Akhir (PA) yang meneliti **efektivitas Task-Adaptive Pre-Training (TAPT)** untuk mengatasi domain shift pada klasifikasi berita palsu berbasis judul berita (headline-only), menggunakan model transformer BERT, RoBERTa, dan DeBERTa.
