function Footer() {
  return (
    <footer style={{ backgroundColor: "#e4c918e9" }} className="bg-gray-900 text-gray-300 py-10 ">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Section: Contact */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h4 className="text-xl font-bold text-black mb-3">Nous contacter</h4>
          
          <div className="flex flex-col gap-2">
            <span>✉️ jaafarbarka@gmail.com</span>
            <span>📞 40 464 409 - 73 282 480</span>
            <a
              href="https://www.google.com/maps?q=35.805513,10.652476"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-blue-400 hover:text-blue-500 hover:underline transition-colors"
            >
              📍 شارع البيئة ، سيدي عبدالحميد ، سوسة
            </a>
          </div>
        </div>

      
     

      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        © 2025 Façonnage d'Armatures. Tous droits réservés.
      </div>
    </footer>
  );
}

export default Footer;