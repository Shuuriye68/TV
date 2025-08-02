 function Footer() {
  return (
    <div className="bg-[#1E1E2F]  text-white px-6 py-10 md:flex md:justify-between md:px-[30px] md:py-[30px] gap-10">
      
      {/* Qeybta 1aad */}
      <div className="mb-10 md:mb-0">
        <h1 className="text-[28px] md:text-[32px] font-bold">INFORMATION</h1>
        <p className="w-full md:w-[230px] mt-6 ml-2 md:ml-10">
          Welcome To Insurevibe.com — My Personal Website Blog. This website makes reviews about sports...
        </p>
      </div>

      {/* Qeybta 2aad */}
      <div className="mb-10 md:mb-0">
        <h1 className="text-[28px] md:text-[32px] font-bold">ACCOUN</h1>
        <ul className="ml-4 mt-2 space-y-1">
          <li>My accoun</li>
          <li>My others</li>
          <li>Returs</li>
          <li>Shipping </li>
          <li>My ....</li>
        </ul>
      </div>

      {/* Qeybta 3aad */}
      <div className="mb-10 md:mb-0">
        <h1 className="text-[28px] md:text-[32px] font-bold">Quick Links</h1>
        <ul className="ml-4 mt-2 space-y-1">
          <li>Privacy Policy</li>
          <li>Terms &</li>
          <li>Conditions</li>
          <li>Disclaimer</li>
        </ul>
      </div>

      {/* Qeybta 4aad */}
      <div>
        <h1 className="text-[28px] md:text-[32px] font-bold">Follow Us</h1>
        <div className="flex items-center gap-4 mt-4 ml-2">
          <i className="fa-brands fa-square-facebook text-[32px] text-white"></i>
          <i className="fa-brands fa-square-youtube text-red-600 text-[32px]"></i>
          <i className="fa-brands fa-square-x-twitter text-[32px] text-white"></i>
        </div>
      </div>

    </div>
  );
}

export default Footer
