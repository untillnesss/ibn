import { ref, watch } from 'vue'

// Toggle "Tampilkan belum terverifikasi" di halaman silsilah.
export const showPending = ref(false)

// true selama form edit/detail anggota terbuka (bilah akun disembunyikan agar tidak menimpa form).
export const editFormOpen = ref(false)

// Arah tree silsilah: 'down' = menurun ke bawah, 'side' = menurun ke samping (kanan).
// Disimpan di localStorage supaya pilihan bertahan setelah reload.
const LAYOUT_KEY = 'ibn.treeLayout'
export const treeLayout = ref(localStorage.getItem(LAYOUT_KEY) === 'side' ? 'side' : 'down')
watch(treeLayout, (value) => localStorage.setItem(LAYOUT_KEY, value))
