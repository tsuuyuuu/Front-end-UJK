import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddSiswa() {
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tgl, setTgl] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    axios
      .post("http://localhost:3000/api/siswa", { nama, alamat, tgl, jurusan })
      .then((res) => {
        alert("Siswa berhasil ditambahkan");
        setNama("");
        setAlamat("");
        setTgl("");
        setJurusan("");
        navigate("/data-siswa"); // langsung balik ke halaman data siswa
      })
      .catch((err) => {
        console.error(err.response || err);
        alert("Gagal menambahkan siswa");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="card mt-4 shadow-sm">
      <div className="card-header text-center bg-success text-white">
        <h3>Tambah Siswa</h3>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nama"
            className="form-control mb-2"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Alamat"
            className="form-control mb-2"
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
          />
          <input
            type="date"
            className="form-control mb-2"
            value={tgl}
            onChange={(e) => setTgl(e.target.value)}
          />
          <input
            type="text"
            placeholder="Jurusan"
            className="form-control mb-2"
            value={jurusan}
            onChange={(e) => setJurusan(e.target.value)}
          />
          <button className="btn btn-primary col-12" disabled={loading}>
            {loading ? "Loading..." : "Tambah Siswa"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddSiswa;
