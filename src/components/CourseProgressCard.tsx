import ProgressBar from "./ProgressBar";

export default function CourseProgressCard() {
  return (
    <div className="  w-full flex flex-col gap-4">
      {/* Course Title */}
      <div className="bg-white flex flex-col-reverse p-6 gap-3 rounded-2xl shadow-md">
        <ProgressBar progress={50} />
        <h3 className="mt-2">درصد پیشرفت دوره</h3>
        <h3 className="text-xl font-bold text-gray-800 text-right">
          دوره جامع طراحی سایت با Wordpress
        </h3>

        {/* Image & Info */}
        <div className="flex items-center gap-6">
          {/* Image */}
          <div className="w-full h-auto rounded-xl overflow-hidden shrink-0">
            <img
              src="/test.jpg" // replace with your image path
              alt="WordPress Course"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md w-full">
        <h3 className="text-md font-bold text-gray-800 mb-4">عملیات دوره</h3>

        <button className="w-full border border-red-700 hover:bg-red-800 transition text-red-700 hover:text-white text-lg font-medium py-3 mt-6 rounded-2xl">
          افزودن به سبد خرید
        </button>
        <button className="w-full border border-red-700 hover:bg-red-800 transition text-red-700 hover:text-white text-lg font-medium py-3 mt-6 rounded-2xl">
          افزودن به سبد خرید
        </button>
        <button className="w-full border border-red-700 hover:bg-red-800 transition text-red-700 hover:text-white text-lg font-medium py-3 mt-6 rounded-2xl">
          افزودن به سبد خرید
        </button>
      </div>
    </div>
  );
}
