function Heeder() {
  return (
    <div className="bg-[#1E1E2F] text-white h-[300px]">
      {/* Header for large screens */}
      <div className="hidden md:flex justify-between px-20 py-4 items-center">
        <h1 className="text-3xl font-semibold">
          Needus <span className="text-[#F94C66] text-5xl">.</span>
        </h1>

        <div className="flex gap-10 items-center">
          <h1 className="text-[18px]">Login</h1>
          <h1 className="text-[18px]">Sign up</h1>

          <div>
            <i className="fa-regular fa-heart text-xl"></i>
          </div>

          <div className="relative">
            <i className="fa-solid fa-shopping-cart text-3xl font-semibold"></i>
            <div className="absolute -top-2 -right-3">
              <h1 className="bg-[#F94C66] rounded-full text-center w-6 h-6 text-white text-sm flex items-center justify-center">
                6
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Header for mobile (small screens) */}
      <div className="flex md:hidden justify-between px-5 py-3 items-center">
        <h1 className="text-2xl font-semibold">
          Needus <span className="text-[#F94C66] text-3xl">.</span>
        </h1>

        <div className="flex items-center gap-4 py-3">
          <i className="fa-regular fa-heart text-xl"></i>

          <div className="relative">
            <i className="fa-solid fa-shopping-cart text-2xl font-semibold"></i>
            <div className="absolute -top-2 -right-2">
              <h1 className="bg-[#F94C66] rounded-full w-5 h-5 text-white text-xs flex items-center justify-center">
                6
              </h1>
            </div>
          </div>

          <i className="fa-solid fa-bars text-2xl bg-[#F94C66] w-9 h-9 pt-1 text-white text-center flex items-center justify-center rounded-md"></i>
        </div>
      </div>

      {/* Section2: TV Collection */}
      <div className="px-4 md:ml-[40%] mt-20 space-y-2 md:space-y-3 text-center md:text-left text-white">
        <h1 className="font-semibold text-2xl md:text-3xl">TV COLLECTION</h1>
        <p className="text-slate-400 text-sm md:text-base">
          HOME / PRODUCT / TV COLLECTION
        </p>
      </div>
    </div>
  );
}

export default Heeder;
