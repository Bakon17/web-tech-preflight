# Kampüs Etkinlikleri API

Express + Mongoose ile yazılmış REST API. Veriler MongoDB Atlas'ta tutulur.

## Çalıştırma

```
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

Windows PowerShell'de `cp` yerine: `copy .env.example .env`

`.env` içine kendi Atlas adresini yaz. Gerçek adres GitHub'a gönderilmez.

## Ortam değişkenleri

| Değişken | Açıklama | Varsayılan |
|---|---|---|
| PORT | Sunucunun portu | 3000 |
| MONGODB_URI | MongoDB Atlas bağlantı adresi | — |

## REST sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|---|---|---|---|---|---|