import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


function DataSiswa() {
  const [loading, setLoading] = useState(false);
  const [siswaList, setSiswaList] = useState([]);

  useEffect(() => {
    fetchSiswa();
  }, []);

  const fetchSiswa = () => {
    setLoading(true);
    axios
      .get("http://localhost:3000/api/siswa")
      .then((res) => {
        setSiswaList(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err.response || err);
        alert("Gagal mengambil data siswa");
        setLoading(false);
      });
  };

  const handleDelete = (kode, index) => {
    if (window.confirm("Yakin ingin menghapus siswa ini?")) {
      axios
        .delete(`http://localhost:3000/api/siswa/${kode}`)
        .then((res) => {
          alert(res.data.message);
          const newList = [...siswaList];
          newList.splice(index, 1);
          setSiswaList(newList);
        })
        .catch((err) => {
          console.error(err.response || err);
          alert("Gagal menghapus siswa");
        });
    }
  };

  return (
    <div className="card mt-4 shadow-sm">
      <div className="card-header text-center bg-primary text-white">
        <h3>Data Siswa</h3>
      </div>

      <div className="card-body">
        <div className="mb-3 text-end">
          <Link to="/add-Siswa" className="btn btn-success">
            Tambah Data Siswa
          </Link>
        </div>
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : (
          <table className="table table-hover">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>Alamat</th>
                <th>Tanggal Lahir</th>
                <th>Jurusan</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {siswaList.map((item, index) => (
                <tr key={item.kode}>
                  <td>{index + 1}</td>
                  <td>{item.nama}</td>
                  <td>{item.alamat}</td>
                  <td>{item.tgl}</td>
                  <td>{item.jurusan}</td>
                  <td>
                    <Link
                      className="btn btn-sm btn-warning me-2"
                      to={`/edit-Siswa/${item.kode}`}
                    >
                      Ubah
                    </Link>
                    <Link
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(item.kode, index)} // kasih item.id dan index sama kayak di map
                    >
                      Hapus
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default DataSiswa;
