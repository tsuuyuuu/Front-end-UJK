import { Routes, Route } from "react-router-dom";
import AddSiswa from "./FormSiswa";
import DataSiswa from "./TableSiswa";
import EditSiswa from "./EditSiswa";
function AppRoutes() {
    return(
        <div className="container">
            <Routes>    
                <Route path="/" element={<DataSiswa/>}/>
                <Route path="/add-Siswa" element={<AddSiswa/>}/>
                <Route path="/data-Siswa" element={<DataSiswa/>}/>
                <Route path="/edit-Siswa/:kode" element={<EditSiswa/>}/>
            </Routes>
        </div>
    );
}

export default AppRoutes;