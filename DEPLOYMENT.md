# Panduan Deployment NEXT INSIGHT

Dokumen ini berisi panduan lengkap untuk mendeploy NEXT INSIGHT ke GitHub Pages.

## 📋 Prerequisites

- Git installed
- GitHub account
- Repository di GitHub (nextinsight.github.io)

## 🚀 Langkah-Langkah Deployment

### 1. Persiapan Repository

```bash
# Navigasi ke folder project
cd /home/ubuntu/next-insight

# Inisialisasi git repository
git init

# Tambahkan remote repository
git remote add origin https://github.com/nextinsight/nextinsight.github.io.git

# Verifikasi remote
git remote -v
```

### 2. Konfigurasi Git

```bash
# Set user name dan email
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Atau set secara global
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 3. Commit Files

```bash
# Add semua files
git add .

# Buat commit pertama
git commit -m "Initial commit: NEXT INSIGHT website"

# Lihat status
git status
```

### 4. Push ke GitHub

```bash
# Push ke main branch
git push -u origin main

# Jika ada error, gunakan force push (hati-hati!)
git push -u origin main --force
```

### 5. Enable GitHub Pages

1. Buka repository di GitHub
2. Klik **Settings** (gear icon)
3. Pilih **Pages** di sidebar kiri
4. Di bagian "Build and deployment":
   - Source: Pilih "Deploy from a branch"
   - Branch: Pilih "main" dan folder "/ (root)"
5. Klik **Save**

### 6. Tunggu Deployment

- GitHub akan memproses deployment
- Biasanya selesai dalam 1-2 menit
- Cek status di tab "Deployments"

### 7. Akses Website

Website akan tersedia di: `https://nextinsight.github.io`

## 🔄 Update Website

Setelah deployment awal, untuk update:

```bash
# Buat perubahan pada file

# Add changes
git add .

# Commit dengan pesan deskriptif
git commit -m "Update: Deskripsi perubahan"

# Push ke GitHub
git push origin main
```

## 🌐 Custom Domain (Opsional)

### Setup Custom Domain

1. Beli domain dari registrar (Namecheap, GoDaddy, dll)
2. Di GitHub repository settings → Pages
3. Masukkan custom domain di field "Custom domain"
4. Klik **Save**

### Update DNS Records

Di domain registrar, tambahkan A records:

```
Type: A
Name: @
Value: 185.199.108.153
Value: 185.199.109.153
Value: 185.199.110.153
Value: 185.199.111.153
```

Atau gunakan CNAME:

```
Type: CNAME
Name: www
Value: nextinsight.github.io
```

Tunggu 24-48 jam untuk DNS propagation.

## 🔒 SSL/HTTPS

GitHub Pages otomatis menyediakan SSL certificate. Untuk mengaktifkan:

1. Di GitHub Pages settings
2. Centang "Enforce HTTPS"
3. Klik **Save**

## 📊 Monitoring

### Check Deployment Status

```bash
# Lihat git log
git log --oneline

# Lihat remote branches
git branch -r

# Lihat status
git status
```

### GitHub Actions

GitHub Pages menggunakan GitHub Actions untuk build. Cek status:

1. Buka repository
2. Klik **Actions** tab
3. Lihat workflow status

## 🐛 Troubleshooting

### Website tidak muncul

1. Pastikan file `index.html` ada di root folder
2. Periksa GitHub Pages settings
3. Tunggu beberapa menit untuk propagation
4. Clear browser cache (Ctrl+Shift+Delete)

### 404 Error

1. Pastikan path file benar
2. Gunakan relative paths: `/assets/css/style.css`
3. Jangan gunakan absolute paths

### CSS/JS tidak loading

1. Periksa console browser (F12)
2. Pastikan file paths benar
3. Pastikan file sudah di-commit dan di-push

### Domain tidak bekerja

1. Tunggu DNS propagation (24-48 jam)
2. Verifikasi DNS records di registrar
3. Test DNS dengan: `nslookup yourdomain.com`

## 📝 Best Practices

1. **Commit Messages**: Gunakan pesan yang deskriptif
2. **Frequent Commits**: Commit changes secara regular
3. **Branch Strategy**: Gunakan branches untuk fitur baru
4. **Testing**: Test website lokal sebelum push
5. **Documentation**: Update README untuk perubahan besar

## 🔧 Local Testing

Sebelum push, test website secara lokal:

```bash
# Gunakan Python simple server
cd /home/ubuntu/next-insight
python3 -m http.server 8000

# Buka browser: http://localhost:8000
```

## 📚 Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Pages Custom Domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [GitHub Actions](https://docs.github.com/en/actions)

## 🆘 Support

Jika mengalami masalah:

1. Cek GitHub Pages documentation
2. Lihat GitHub Actions logs
3. Hubungi GitHub Support
4. Cek browser console untuk errors

---

**Happy Deploying!** 🎉
