# JWT SQL Test - .NET Core Web API

JWT Token authentication ve MS SQL kullanan katmanlı bir .NET Core projesi.

## Proje Yapısı

```
JwtSqlTest/
├── Backend/                    # .NET Core Web API
│   ├── Controllers/           # API Controllers
│   │   ├── AuthController.cs  # Login/Register
│   │   └── ProductsController.cs
│   ├── Models/                # Database Models
│   │   ├── User.cs
│   │   └── Product.cs
│   ├── DTOs/                  # Data Transfer Objects
│   ├── Data/                  # DbContext
│   │   └── ApplicationDbContext.cs
│   ├── Services/              # JWT Token Service
│   │   ├── ITokenService.cs
│   │   └── TokenService.cs
│   ├── Program.cs
│   ├── appsettings.json
│   └── JwtSqlApi.csproj
└── Frontend/                   # HTML/JavaScript Frontend
    └── wwwroot/
        ├── index.html
        ├── css/
        │   └── style.css
        └── js/
            └── app.js
```

## Özellikler

### Backend
- JWT Token Authentication
- MS SQL Server veritabanı
- Entity Framework Core
- RESTful API
- CORS desteği
- Swagger/OpenAPI dokümantasyonu

### Frontend
- Kullanıcı kayıt ve giriş
- JWT token yönetimi
- Ürün CRUD işlemleri
- Responsive tasarım

## Gereksinimler

- .NET 8.0 SDK
- SQL Server (LocalDB veya Express)
- Modern web tarayıcısı

## Kurulum

### 1. SQL Server Yapılandırması

`appsettings.json` dosyasındaki connection string'i kendi SQL Server bilgilerinize göre güncelleyin:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost,1433;Database=JwtSqlTestDB;User Id=sa;Password=YourStrong@Passw0rd;TrustServerCertificate=True;"
}
```

### 2. Backend'i Çalıştırma

```bash
cd Backend
dotnet restore
dotnet build
dotnet run
```

Backend http://localhost:5000 adresinde çalışacaktır.

Swagger UI: http://localhost:5000/swagger

### 3. Frontend'i Çalıştırma

Frontend için basit bir HTTP server kullanabilirsiniz:

```bash
cd Frontend/wwwroot

# Python ile
python -m http.server 8080

# Node.js http-server ile
npx http-server -p 8080

# Visual Studio Code Live Server extension ile
# index.html'e sağ tıklayıp "Open with Live Server"
```

Frontend http://localhost:8080 adresinde çalışacaktır.

## Kullanım

### 1. Kayıt Olma
- Frontend'i açın
- "Kayıt Ol" butonuna tıklayın
- Kullanıcı adı, email ve şifre girin
- Otomatik olarak giriş yapılacaktır

### 2. Giriş Yapma
- Kullanıcı adı ve şifrenizi girin
- "Giriş Yap" butonuna tıklayın

### 3. Ürün İşlemleri
- Giriş yaptıktan sonra ürün ekleme formunu göreceksiniz
- Yeni ürün ekleyebilirsiniz
- Ürün listesini görüntüleyebilirsiniz
- Ürünleri silebilirsiniz

## API Endpoints

### Auth Endpoints
- `POST /api/auth/register` - Yeni kullanıcı kaydı
- `POST /api/auth/login` - Kullanıcı girişi

### Products Endpoints (JWT Token gerektirir)
- `GET /api/products` - Tüm ürünleri listele
- `GET /api/products/{id}` - Tek ürün detayı
- `POST /api/products` - Yeni ürün ekle
- `PUT /api/products/{id}` - Ürün güncelle
- `DELETE /api/products/{id}` - Ürün sil

## Veritabanı

Proje ilk çalıştırıldığında veritabanı otomatik olarak oluşturulacaktır (`EnsureCreated`).

### Manuel Migration (İsteğe bağlı)

```bash
cd Backend
dotnet ef migrations add InitialCreate
dotnet ef database update
```

## Güvenlik Notları

- Üretim ortamında şifre hashleme için BCrypt veya Identity kullanılmalıdır
- JWT secret key güvenli bir şekilde saklanmalıdır
- HTTPS kullanılmalıdır
- CORS politikaları üretim için kısıtlanmalıdır

## Mimari

```
Frontend (HTML/JS)
    ↓ HTTP/HTTPS
Backend API (.NET Core)
    ↓ Entity Framework Core
Database (MS SQL Server)
```

## Lisans

MIT
