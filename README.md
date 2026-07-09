# KampusMarket

KampusMarket adalah aplikasi marketplace jual-beli barang bekas mahasiswa berbasis React Native dan Expo. Proyek ini mengimplementasikan gaya desain "Campus Neo-Flat" (Neo-Brutalist) dengan integrasi data produk dari API DummyJSON.

## Prasyarat

Sebelum memulai, pastikan Anda telah memasang perangkat lunak berikut:
- Node.js (versi 18 atau yang lebih baru)
- npm (Node Package Manager)
- Expo Go di perangkat HP Anda (Android/iOS) atau emulator Android/iOS di komputer Anda

## Dependensi Utama yang Digunakan

Aplikasi ini menggunakan beberapa dependensi eksternal berikut untuk menunjang fitur-fiturnya:
* **`@react-navigation/native` & `@react-navigation/native-stack`**: Digunakan untuk mengelola alur navigasi Stack (seperti navigasi ke halaman Detail Produk).
* **`@react-navigation/bottom-tabs`**: Digunakan untuk membuat navigasi menu utama berbentuk tab di bawah layar.
* **`@react-native-async-storage/async-storage`**: Digunakan untuk menyimpan sesi autentikasi pengguna secara lokal dan persisten.
* **`@react-native-community/netinfo`**: Digunakan untuk mendeteksi status konektivitas internet secara *real-time* untuk menampilkan komponen `OfflineBanner`.
* **`expo-font` & `@expo-google-fonts/` (Montserrat & Inter)**: Digunakan untuk memuat dan merender font kustom Google Fonts sesuai dengan identitas desain "Campus Neo-Flat".
* **`@expo/vector-icons`**: Digunakan untuk merender ikon-ikon antarmuka dari Ionicons.

## Langkah-Langkah Menjalankan Proyek

1. **Masuk ke Direktori Proyek**
   Buka terminal/command prompt dan masuk ke folder `kampus-market`:
   ```bash
   cd kampus-market
   ```

2. **Instalasi Dependensi**
   Pasang semua dependensi proyek dengan menjalankan:
   ```bash
   npm install
   ```

3. **Menjalankan Metro Bundler**
   Mulai server pengembangan Expo dengan perintah:
   ```bash
   npx expo start
   ```

4. **Menjalankan di Emulator atau Perangkat HP**
   Setelah Metro Bundler berjalan:
   - **Perangkat HP (Expo Go)**: Pindai kode QR yang muncul di terminal menggunakan aplikasi kamera (iOS) atau aplikasi Expo Go (Android).
   - **Android Emulator**: Tekan tombol `a` pada keyboard di terminal Anda.
   - **iOS Simulator**: Tekan tombol `i` pada keyboard di terminal Anda.
