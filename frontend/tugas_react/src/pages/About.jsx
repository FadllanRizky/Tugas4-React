// About.jsx
import Navbar from "../components/Navbar";
import { FiUsers, FiTarget, FiTrendingUp } from "react-icons/fi";

function About() {
  const features = [
    { icon: <FiUsers className="text-3xl" />, title: "Manajemen Client", desc: "Kelola data client dengan mudah dan efisien" },
    { icon: <FiTarget className="text-3xl" />, title: "Tracking Aktifitas", desc: "Pantau status aktifitas client secara real-time" },
    { icon: <FiTrendingUp className="text-3xl" />, title: "Analisis Data", desc: "Lihat statistik dan perkembangan bisnis Anda" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Tentang Client Manager
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Platform manajemen client modern yang membantu Anda mengelola hubungan dengan client secara efisien
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;