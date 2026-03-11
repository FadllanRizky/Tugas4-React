import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { FiEdit2, FiTrash2, FiUserPlus, FiSearch } from "react-icons/fi";

function ClientList() {

  const [clients, setClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    job: "",
    rate: "",
    isactive: true
  });

  /* =========================
     GET CLIENT
  ========================= */

  const getClients = async () => {
    try {
      setLoading(true);
      const res = await API.get("/clients");
      setClients(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getClients();
  }, []);

  /* =========================
     FORM INPUT
  ========================= */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* =========================
     ADD CLIENT
  ========================= */

  const addClient = async () => {
  try {

    await API.post("/clients", {
      ...formData,
      rate: Number(formData.rate)
    });

    getClients();

    setShowForm(false);

    setFormData({
      name: "",
      email: "",
      job: "",
      rate: "",
      isactive: true
    });

  } catch (error) {
    console.error(error.response?.data || error);
  }
};
  /* =========================
     EDIT CLIENT
  ========================= */

  const editClient = (client) => {

    setFormData(client);

    setEditingId(client.id);

    setShowForm(true);

  };

  /* =========================
     UPDATE CLIENT
  ========================= */

  const updateClient = async () => {
    try {

      await API.put(`/clients/${editingId}`, formData);

      getClients();

      setEditingId(null);

      setShowForm(false);

    } catch (error) {
      console.error(error);
    }
  };

  /* =========================
     DELETE CLIENT
  ========================= */

  const deleteClient = async (id) => {

    if (!confirm("Yakin ingin menghapus client?")) return;

    try {

      await API.delete(`/clients/${id}`);

      getClients();

    } catch (error) {
      console.error(error);
    }

  };

  /* =========================
     TOGGLE STATUS
  ========================= */

  const toggleStatus = async (client) => {

    try {

      await API.patch(`/clients/status/${client.id}`, {
        isactive: !client.isactive
      });

      getClients();

    } catch (error) {
      console.error(error);
    }

  };

  /* =========================
     SEARCH FILTER
  ========================= */

  const filteredClients = clients.filter(client =>
    client.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.job?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-7xl mx-auto p-6">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Client List
          </h2>

          <button
            onClick={() => {
              setShowForm(true);
              setEditingId(null);
            }}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded"
          >
            <FiUserPlus />
            Tambah Client
          </button>

        </div>

        {/* SEARCH */}

        <div className="relative mb-6">

          <FiSearch className="absolute left-3 top-3 text-gray-400" />

          <input
            type="text"
            placeholder="Search client..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 p-3 border rounded"
          />

        </div>

        {/* TABLE */}

        <div className="bg-white shadow rounded overflow-hidden">

          {loading ? (

            <div className="text-center p-10">
              Loading...
            </div>

          ) : (

            <table className="w-full">

              <thead className="bg-gray-200">

                <tr>

                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Job</th>
                  <th className="p-3 text-left">Rate</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Action</th>

                </tr>

              </thead>

              <tbody>

                {filteredClients.map((client) => (

                  <tr key={client.id} className="border-b">

                    <td className="p-3">{client.name}</td>

                    <td className="p-3">{client.email}</td>

                    <td className="p-3">{client.job}</td>

                    <td className="p-3">Rp {client.rate}</td>

                    <td className="p-3">

                      <span
                        onClick={() => toggleStatus(client)}
                        className={`cursor-pointer px-3 py-1 rounded text-white ${
                          client.isactive
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      >
                        {client.isactive ? "Active" : "Inactive"}
                      </span>

                    </td>

                    <td className="p-3 flex gap-2">

                      <button
                        onClick={() => editClient(client)}
                        className="p-2 bg-yellow-400 text-white rounded"
                      >
                        <FiEdit2 />
                      </button>

                      <button
                        onClick={() => deleteClient(client.id)}
                        className="p-2 bg-red-500 text-white rounded"
                      >
                        <FiTrash2 />
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

      {/* MODAL FORM */}

      {showForm && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded w-96">

            <h3 className="text-xl font-bold mb-4">

              {editingId ? "Edit Client" : "Tambah Client"}

            </h3>

            <input
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-2 mb-3 rounded"
            />

            <input
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-2 mb-3 rounded"
            />

            <input
              name="job"
              placeholder="Job"
              value={formData.job}
              onChange={handleChange}
              className="w-full border p-2 mb-3 rounded"
            />

            <input
              name="rate"
              placeholder="Rate"
              value={formData.rate}
              onChange={handleChange}
              className="w-full border p-2 mb-3 rounded"
            />

            <div className="flex gap-2">

              <button
                onClick={editingId ? updateClient : addClient}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>

              <button
                onClick={() => setShowForm(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default ClientList;