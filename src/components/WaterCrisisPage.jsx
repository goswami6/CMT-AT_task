import Image from "next/image";
export default function WaterCrisisPage() {
  return (
    <section className="py-21 relative z-10 -mt-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#E4E9ED] rounded-3xl shadow-xl p-6 sm:p-10 border-2 border-white relative">
          {/* Grid Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 xl:gap-32 items-center">
            
            {/* Left Column */}
            <div className="w-full max-w-sm lg:max-w-md mx-auto lg:mx-0 text-center lg:text-left relative z-20 mb-8 lg:mb-0">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#03009b] mb-4">
                  Current Situation
                </h3>
                <p className="text-gray-700 text-md sm:text-lg mb-3 leading-relaxed">
                  Approximately <span className="font-semibold">2.2 billion</span> people do not have access to safe drinking water and 
                  <span className="font-semibold"> 3.5 billion</span> people do not have access to clean drinking water.
                  This problem is increasing due to the rapidly increasing population. 
                  Poor water management has further aggravated the crisis.
                </p>
                <p className="text-gray-700 text-md sm:text-lg leading-relaxed">
                  The top countries facing severe water crisis include <span className="font-semibold">Lebanon, Pakistan, Afghanistan, Syria, Yemen,</span> and <span className="font-semibold">Ethiopia</span>.
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div className="w-full max-w-sm lg:max-w-md mx-auto lg:mx-0 text-center lg:text-right relative z-20">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#03009b] mb-4">
                  Health Impact of <br /> contaminated water
                </h3>
                <p className="text-gray-700 text-md sm:text-lg mb-3 leading-relaxed">
                  Every <span className="font-semibold">33 seconds</span> a person dies from heart disease worldwide and around 
                  <span className="font-semibold"> 26,300</span> people die from cancer every day.
                </p>
                <p className="text-gray-700 text-md sm:text-lg leading-relaxed">
                  Contaminated water releases harmful bacteria and microplastics which lead to serious health problems like 
                  <span className="font-semibold"> cancer, high blood pressure,</span> and <span className="font-semibold">heart disease</span>.
                </p>
              </div>
            </div>
          </div>

          {/* Floating Water Drop for Large Screen */}
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none opacity-70 hidden lg:block">
  <div className="relative w-[180px] h-[180px] xl:w-[240px] xl:h-[240px]">
    <div className="absolute inset-0 bg-blue-400/20 rounded-full animate-pulse"></div>
    <Image
      src="/water-droplet.webp"
      alt="Water Droplet"
      fill
      className="object-contain animate-float opacity-80"
      priority
    />
  </div>
</div>


          {/* Floating Water Drop for Mobile */}
          <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 pointer-events-none opacity-70">
            <div className="relative w-[60px] h-[60px] md:w-[80px] md:h-[80px]">
              <div className="absolute inset-0 bg-blue-400/20 rounded-full animate-pulse"></div>
               <Image
      src="/water-droplet.webp"
      alt="Water Droplet"
      fill
      className="object-contain animate-float opacity-80"
      priority
    />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
