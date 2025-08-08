import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="w-full mt-6">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between bg-[#E6E9F2] py-8 md:px-14 px-5 rounded-xl">
        
        {/* Text Section */}
        <div className="md:pl-8 mt-10 md:mt-0 text-center md:text-left">
          <p className="text-orange-600 pb-1">Limited Time Offer 30% Off</p>
          <h1 className="text-3xl md:text-[40px] md:leading-[48px] font-semibold max-w-xl md:max-w-lg">
            Experience Pure Sound - Your Perfect Headphones Awaits!
          </h1>
          <div className="flex items-center mt-6 gap-4 justify-center md:justify-start">
            <button className="md:px-10 px-7 md:py-2.5 py-2 bg-orange-600 rounded-full text-white font-medium hover:bg-orange-700 transition">
              Buy Now
            </button>
            <button className="group flex items-center gap-2 px-6 py-2.5 font-medium">
              Find More
              <img
                className="group-hover:translate-x-1 transition"
                src={assets.arrow_icon}
                alt="arrow_icon"
              />
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex items-center justify-center mt-6 md:mt-0">
          <img
            className="md:w-72 w-48 object-contain"
            src={assets.header_headphone_image}
            alt="Headphones Promotion"
            width={400}
            height={400}
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
