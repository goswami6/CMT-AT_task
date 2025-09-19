import Image from "next/image";
import excellence from "../../public/excellence.svg";
export default function EmpireBluePage() {
  return (
    <section className="py-18 relative z-10 -mt-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="bg-[#E4E9ED] rounded-3xl shadow-xl p-6 sm:p-10 border-2 border-white relative">
          <div className="grid grid-cols-1 md:grid-cols-5 md:gap-8 items-start">
            
            {/* Left Image */}
            <div className="md:col-span-2 w-full relative z-20 flex items-center justify-center">
              <div className="w-full max-w-md">
               <Image
  src="/detail.webp"
  alt="Empire Blue Water Can"
  width={600}         // set actual width
  height={400}        // set actual height
  className="object-contain"
/>

              </div>
            </div>

            {/* Right Text */}
            <div className="md:col-span-3 w-full relative z-20 mb-16 md:mb-0">
              <div>
                <h3 className="text-2xl md:text-4xl font-bold text-[#03009b] mb-4">
                  Empire Blue Pvt. Ltd.
                </h3>
                <p className="text-gray-700 text-md sm:text-lg leading-relaxed">
                  Our revolutionary water technology is a groundbreaking invention that eliminates 
                  the expiration date on bottled water. By using a unique combination of innovative 
                  ingredients, we prevent reactions in bottled water—especially when exposed to 
                  sunlight—that produce microplastics and harmful bacteria. 
                  <br /><br />
                  This addresses major health risks associated with bottled water, including 
                  diseases like cancer and heart disease. Our innovation not only maintains 
                  water purity and freshness for life, but also provides health benefits such as 
                  <span className="font-semibold"> cancer prevention, heart attack protection,</span> 
                  and <span className="font-semibold">boosted immunity</span>. 
                  With a global reach, we aim to transform the water industry and provide safe 
                  drinking water to the billions of people who currently lack access.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Card 1 */}
          <div className="bg-[#E4E9ED] rounded-3xl shadow-xl p-6 items-start">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Image src="/excellence.svg" alt="Revolutionary Technology" width={28} height={28} />
            </div>
            <div className="mt-4">
              <h4 className="text-[#03009b] text-xl font-semibold mb-3">
                Revolutionary Technology
              </h4>
              <p className="text-gray-700 text-base leading-relaxed">
                Groundbreaking invention that eliminates the expiration date on bottled water
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#E4E9ED] rounded-3xl shadow-xl p-6 items-start">
            <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center">
               <Image src="/pure.svg" alt="Revolutionary Technology" width={28} height={28} />
            </div>
            <div className="mt-4">
              <h4 className="text-[#03009b] text-xl font-semibold mb-3">
                Safe & Pure
              </h4>
              <p className="text-gray-700 text-base leading-relaxed">
                Ensuring lifelong freshness and health through advanced purification
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#E4E9ED] rounded-3xl shadow-xl p-6 items-start">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center">
              <Image src="/eco.svg" alt="Sustainable Solution" width={28} height={28} />
            </div>
            <div className="mt-4">
              <h4 className="text-[#03009b] text-xl font-semibold mb-3">
                Sustainable Solution
              </h4>
              <p className="text-gray-700 text-base leading-relaxed">
                Eco-friendly approach to water preservation and distribution
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
