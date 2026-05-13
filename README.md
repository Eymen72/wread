# WRead

Sosyal etkileşim platformu için temiz, fonksiyonel ve üretim-odaklı bir başlangıç noktası.

## Özellikler

- **Kimlik Doğrulama:** Güvenli kayıt ve giriş sistemi (bcrypt + JWT)
- **Gönderi Sistemi:** Kullanıcılar gönderi paylaşabilir, listeleyebilir ve silebilir
- **Yorum Sistemi:** Gönderilere yorum yapma ve yorumları yönetme
- **Veritabanı:** Prisma ORM ile SQLite şeması (Kullanıcılar, Gönderiler, Yorumlar)
- **Türkçe Arayüz:** Tüm kullanıcı arayüzü öğeleri Türkçedir

## Teknoloji Yığını

### Backend
- Node.js + Express + TypeScript
- Prisma ORM + SQLite
- bcryptjs + jsonwebtoken
- Zod (doğrulama)

### Frontend
- React + Vite + TypeScript
- React Router DOM
- Tailwind CSS

## Kurulum

### 1. Backend Başlatma

```bash
cd server
npm install
npx prisma db push
npm run dev
```

Sunucu varsayılan olarak `http://localhost:5000` adresinde çalışır.

### 2. Frontend Başlatma

```bash
cd client
npm install
npm run dev
```

İstemci varsayılan olarak `http://localhost:5173` adresinde çalışır. Vite proxy yapılandırması sayesinde `/api` istekleri otomatik olarak backend'e yönlendirilir.

## API Uç Noktaları

| Yöntem | Yol | Açıklama | Kimlik Doğrulama |
|--------|-----|----------|----------------|
| POST | `/api/auth/register` | Kayıt ol | Hayır |
| POST | `/api/auth/login` | Giriş yap | Hayır |
| GET | `/api/posts` | Tüm gönderileri listele | Hayır |
| GET | `/api/posts/:id` | Gönderi detayı (yorumlarla birlikte) | Hayır |
| POST | `/api/posts` | Yeni gönderi oluştur | Evet |
| DELETE | `/api/posts/:id` | Gönderiyi sil | Evet (sadece sahibi) |
| GET | `/api/comments/post/:postId` | Gönderinin yorumlarını listele | Hayır |
| POST | `/api/comments/post/:postId` | Gönderiye yorum yap | Evet |
| DELETE | `/api/comments/:id` | Yorumu sil | Evet (sadece sahibi) |

## Klasör Yapısı

```
YENİ/
├── server/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── db.ts
│   │   ├── index.ts
│   │   ├── middleware/
│   │   │   └── auth.ts
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── posts.ts
│   │   │   └── comments.ts
│   │   └── types/
│   │       └── index.ts
│   ├── .env
│   └── package.json
└── client/
    ├── src/
    │   ├── App.tsx
    │   ├── main.tsx
    │   ├── api/
    │   │   └── index.ts
    │   ├── components/
    │   │   ├── Navbar.tsx
    │   │   ├── PostCard.tsx
    │   │   ├── PostForm.tsx
    │   │   ├── CommentForm.tsx
    │   │   └── CommentList.tsx
    │   ├── context/
    │   │   └── AuthContext.tsx
    │   ├── pages/
    │   │   ├── Home.tsx
    │   │   ├── Login.tsx
    │   │   ├── Register.tsx
    │   │   └── PostDetail.tsx
    │   └── types/
    │       └── index.ts
    ├── index.html
    └── package.json
```

## Güvenlik Notları

- `.env` dosyasındaki `JWT_SECRET` değerini üretim ortamında değiştirin.
- `DATABASE_URL` SQLite yerine PostgreSQL veya MySQL ile değiştirilebilir.
