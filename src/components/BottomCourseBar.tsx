export default function BottomCourseBar() {
  return (
    <div className="fixed bottom-16 right-0 left-0 z-50  md:hidden">
      <div className="w-[90%] mx-auto bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.06)] border border-gray-200 py-2.5 px-3 rounded-lg flex items-center justify-between gap-3">
        {/* Price Section */}
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-gray-500">قیمت</span>
            <span className="text-red-700 font-bold text-base">
              ۲,۰۰۰,۰۰۰ تومان
            </span>
            <span className="text-[11px] text-gray-400 line-through">
              ۳,۰۰۰,۰۰۰ تومان
            </span>
          </div>
        </div>

        {/* Button */}
        <button className="flex-1 max-w-[55%] bg-red-700 hover:bg-red-800 text-white py-2.5 rounded-xl font-bold text-sm transition-colors">
          افزودن به سبد خرید
        </button>
      </div>
    </div>
  );
}
