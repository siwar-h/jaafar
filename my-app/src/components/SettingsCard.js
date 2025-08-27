function SettingsCard({ prixDefautKg, setPrixDefautKg, moDefautKg, setMoDefautKg }) {
  return (
    <div className="card bg-gray-800 p-4 rounded-lg overflow-hidden">
      <div className="row">
        <div className="col animate-marquee whitespace-nowrap text-2xl font-bold text-black">
          Jaàfar Barka
        </div>
      </div>
      <div className="row">
        <div className="col animate-marquee whitespace-nowrap text-2xl font-bold text-black">
          تشكيل ألي للحديد
        </div>
      </div>

      {/* Styles de l'animation */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
export default SettingsCard;
