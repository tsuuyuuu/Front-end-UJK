import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditSiswa() {
  const [loading, setLoading] = useState(false);
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tgl, setTgl] = useState("");
  const [jurusan, setJurusan] = useState("");

  const { kode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:3000/api/siswa/${kode}`).then((res) => {
      console.log("Data dari backend:", res.data); // <--- ini
      const data = res.data;
      setNama(data.nama);
      setAlamat(data.alamat);
      setTgl(data.tgl.split("T")[0]);
      setJurusan(data.jurusan);
      setLoading(false);
    });
  }, [kode]);

  const handleUpdate = (e) => {
    e.preventDefault();
    setLoading(true);
    axios
      .put(`http://localhost:3000/api/siswa/${kode}`, {
        nama,
        alamat,
        tgl,
        jurusan,
      })
      .then((res) => {
        alert(res.data.message);
        setLoading(false);
        navigate("/data-siswa");
      })
      .catch((err) => {
        alert("Gagal memperbarui data siswa");
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="card">
      <div className="card-header text-center">
        <h3>Edit Data Siswa</h3>
      </div>
      <div className="card-body">
        {loading ? (
          <div className="text-center">Loading data...</div>
        ) : (
          <form onSubmit={handleUpdate}>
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
            <button className="btn btn-primary col-12">
                Ubah data siswa
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default EditSiswa;
