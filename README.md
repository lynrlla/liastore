## Penerapan Konsep React pada LiaStore

LiaStore merupakan aplikasi katalog produk Beauty dan Fashion yang dikembangkan menggunakan React dan Vite. Aplikasi ini dibuat untuk menerapkan beberapa konsep dalam pengembangan aplikasi web modern.

### 1. React Router

LiaStore menggunakan React Router untuk mengatur perpindahan halaman tanpa melakukan reload penuh. Beberapa halaman yang tersedia yaitu:

- Dashboard (`/`)
- Katalog Produk (`/produk`)
- Detail Produk (`/produk/:id`)
- Wishlist (`/wishlist`)
- Kelola Produk (`/kelola-produk`)

Aplikasi juga menerapkan nested route menggunakan `MainLayout` dan dynamic route untuk menampilkan detail produk berdasarkan ID.

### 2. State Management dan Context API

Pengelolaan state dilakukan menggunakan `useState` dan Context API.

- **Local State:** Mengelola data sementara pada komponen, seperti input pencarian dan form.
- **Global State:** Menggunakan `ProductContext` untuk pengelolaan data produk dan `WishlistContext` untuk mengelola daftar produk favorit.
- **Server State:** Mengelola data produk yang diperoleh dari API.
- **URL State:** Menggunakan informasi pada URL untuk menentukan halaman dan ID produk yang ditampilkan.
- **Form State:** Mengelola nilai input dan proses pengisian form pada halaman kelola produk.

### 3. Data Fetching dan API

LiaStore menggunakan DummyJSON sebagai sumber data produk. Proses pengambilan data dilakukan menggunakan `fetch()` yang dipisahkan ke dalam folder `services`.

Data yang diperoleh dari API ditampilkan pada halaman katalog dan detail produk. Aplikasi juga menyediakan penanganan kondisi loading, error, dan empty state.

### 4. Fitur Interaktif

Beberapa fitur yang tersedia dalam LiaStore meliputi:

- Pencarian produk berdasarkan kata kunci.
- Filter kategori produk.
- Pengurutan produk (sorting).
- Pagination untuk membagi tampilan produk.
- Melihat detail produk berdasarkan ID.
- Menambahkan produk ke wishlist.
- Mengelola produk melalui form.

### 5. Custom Hooks dan Reusable Components

LiaStore menggunakan custom hook `useProducts.js` untuk membantu mengelola proses pengambilan dan penggunaan data produk.

Selain itu, terdapat beberapa reusable components yang digunakan kembali pada berbagai bagian aplikasi, seperti:

- `ProductCard`
- `SearchBar`
- `CategoryFilter`
- `SortSelect`
- `Pagination`
- `EmptyState`

Penggunaan komponen dan custom hook membantu membuat kode lebih terstruktur, mudah digunakan kembali, dan lebih mudah dikembangkan.

### 6. Struktur Folder

Struktur folder dalam proyek LiaStore dibagi berdasarkan fungsinya:

- `components`: Menyimpan komponen yang dapat digunakan kembali.
- `context`: Mengelola global state menggunakan Context API.
- `hooks`: Menyimpan custom hooks.
- `layouts`: Menyimpan layout utama aplikasi.
- `pages`: Menyimpan halaman-halaman aplikasi.
- `services`: Menyimpan fungsi untuk berkomunikasi dengan API.
- `assets`: Menyimpan aset seperti gambar.

### 7. Teknologi yang Digunakan

- React
- Vite
- JavaScript
- React Router DOM
- Context API
- DummyJSON API
- CSS

### Link Aplikasi

- **Website:** https://liastore.lianurlaila.my.id/
- **GitHub:** https://github.com/lynrlla/liastore
