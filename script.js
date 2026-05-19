function kirimData() {
  // Mengambil nilai dari setiap elemen input berdasarkan ID
  const nama = document.getElementById("nama").value.trim();
  const nim = document.getElementById("nim").value.trim();
  const peminatanEl = document.querySelector("input[name=peminatan]:checked");
  const alamat = document.getElementById("alamat").value.trim();
  const angkatan = document.getElementById("angkatan").value;
  const tanggal = document.getElementById("tanggal").value;

  // Menangani jika radio button peminatan tidak ada yang dipilih (opsional/jaga-jaga)
  const peminatan = peminatanEl ? peminatanEl.value : "";

  // Menampilkan output ke dalam alert bawaan browser
  alert(
    "Nama : " +
      nama +
      "\nNIM : " +
      nim +
      "\nPeminatan : " +
      peminatan +
      "\nAlamat : " +
      alamat +
      "\nAngkatan : " +
      angkatan +
      "\nTanggal : " +
      tanggal,
  );
}
