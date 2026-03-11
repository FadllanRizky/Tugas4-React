// Contact.jsx
import Navbar from "../components/Navbar";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

function Contact() {
  const contactInfo = [
    { icon: <FiMail />, label: "Email", value: "namakamu@email.com", link: "mailto:namakamu@email.com" },
    { icon: <FiPhone />, label: "Telepon", value: "+62 812-3456-7890", link: "tel:+6281234567890" },
    { icon: <FiMapPin />, label: "Lokasi", value: "Jakarta, Indonesia", link: "#" },
  ];

  const socialLinks = [
    { icon: <FiGithub />, label: "GitHub", url: "#", color: "hover:bg-gray-800" },
    { icon: <FiLinkedin />, label: "LinkedIn", url: "#", color: "hover:bg-blue-700" },
    { icon: <FiTwitter />, label: "Twitter", url: "#", color: "hover:bg-blue-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-12 text-white">
            <h2 className="text-4xl font-bold mb-4">Hubungi Kami</h2>
            <p className="text-xl opacity-90">Ada pertanyaan? Kami siap membantu Anda 24/7</p>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Informasi Kontak</h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.link}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-purple-50 transition-colors group"
                    >
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{info.label}</p>
                        <p className="font-semibold">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Social Links */}
                <div className="mt-8">
                  <h4 className="font-semibold mb-4">Follow kami di:</h4>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        className={`w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:text-white transition-colors ${social.color}`}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-6">Informasi Pengembang</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">👤</span>
                    <div>
                      <p className="text-sm text-gray-500">Nama</p>
                      <p className="font-semibold">Nama Kamu</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📅</span>
                    <div>
                      <p className="text-sm text-gray-500">TTL</p>
                      <p className="font-semibold">Jakarta, 1 Januari 2000</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🎓</span>
                    <div>
                      <p className="text-sm text-gray-500">Pelatihan</p>
                      <p className="font-semibold">React Lanjutan</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">👨‍🏫</span>
                    <div>
                      <p className="text-sm text-gray-500">Instruktur</p>
                      <p className="font-semibold">Arya Segara</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;