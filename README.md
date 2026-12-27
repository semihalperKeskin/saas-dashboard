# VizionBoard

Kanban panosuyla görev takibi yapılan full stack bir proje yönetimi uygulaması.

**[Canlı demo](https://saas-vizionboard.netlify.app)**

![VizionBoard Kanban panosu](assets/home.png)

## Özellikler

- Sütun ve görev ekleme, silme
- Görevleri sürükle-bırak ile taşıma ve sıralama
- Kayıt, giriş ve çıkış (JWT access token + HTTP-only cookie'de refresh token)
- Profil bilgilerini görüntüleme ve güncelleme
- Frontend ve backend arasında paylaşılan Zod şemaları

## Teknolojiler

| Katman | Kullanılanlar |
| :--- | :--- |
| Frontend | React 19, Vite, TypeScript, Redux Toolkit, React Router 7, Tailwind CSS 4, MUI, React Hook Form, @hello-pangea/dnd |
| Backend | NestJS 11, Prisma 6, PostgreSQL, Passport JWT, bcryptjs |
| Monorepo | pnpm workspaces, Turborepo |
| Yayın | Netlify (frontend), Render (backend) |

## Proje yapısı

```
apps/
  frontend/     React uygulaması
  backend/      NestJS API
packages/
  validation/   Ortak Zod şemaları
```

## Kurulum

Gereksinimler: Node.js (LTS), pnpm 10, Docker (veya kendi PostgreSQL sunucun).

```bash
git clone https://github.com/semihalperKeskin/saas-dashboard.git
cd saas-dashboard
pnpm install

# Ortak paketi derle (backend bu çıktıya ihtiyaç duyar)
pnpm --filter @vizionboard/validation build

# Veritabanını başlat
docker compose up -d

# Ortam değişkenleri
cp apps/backend/.env.example apps/backend/.env

# Prisma client ve tablolar
pnpm --filter backend exec prisma generate
pnpm --filter backend exec prisma migrate dev

# Uygulamayı başlat
pnpm dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3000

`packages/validation` içinde değişiklik yaparsan paketi yeniden derle.

## Ortam değişkenleri

### Backend (`apps/backend/.env`)

| Değişken | Açıklama |
| :--- | :--- |
| `DATABASE_URL` | PostgreSQL bağlantı adresi |
| `JWT_ACCESS_SECRET` | Access token imza anahtarı |
| `JWT_REFRESH_SECRET` | Refresh token imza anahtarı (access'ten farklı olmalı) |
| `JWT_EXPIRES_IN` | Access token süresi, ör. `1d` |
| `COOKIE_SECRET` | Cookie imza anahtarı |
| `FRONTEND_URL` | CORS izni verilen adres (varsayılan `http://localhost:5173`) |
| `PORT` | Sunucu portu (varsayılan `3000`) |

### Frontend

| Değişken | Açıklama |
| :--- | :--- |
| `VITE_API_URL` | Canlıdaki backend adresi. Lokalde boş bırak, Vite proxy kullanılır. |

## Ekran görüntüleri

| Giriş | Kayıt | Profil |
| :---: | :---: | :---: |
| ![Giriş ekranı](assets/login.png) | ![Kayıt ekranı](assets/register.png) | ![Profil ekranı](assets/profile.png) |