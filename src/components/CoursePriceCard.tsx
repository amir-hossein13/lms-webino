import BottomCourseBar from "./BottomCourseBar";
import CourseHeader from "./CourseHeader";

export default function CoursePriceCard() {
  return (
    <div className="flex flex-col gap-6">
      {/* Course Header */}
      <CourseHeader />

      {/* Course Info */}
      <div className="bg-white p-6 rounded-2xl hidden md:block shadow-md w-full">
        <h3 className="text-md font-bold text-gray-800 mb-4">اطلاعات دوره</h3>

        <div className="flex justify-between text-gray-600 text-base mb-2">
          <span>قیمت اصلی:</span>
          <span className="line-through">۳,۰۰۰,۰۰۰ تومان</span>
        </div>

        <div className="flex justify-between  text-lg font-bold mb-2">
          <span>قیمت با تخفیف:</span>
          <span className="text-red-600">۲,۰۰۰,۰۰۰ تومان</span>
        </div>

        <div className="flex justify-between  font-semibold border-t pt-3 mt-3">
          <span>تخفیف:</span>
          <span className="text-red-700">۳۳٪</span>
        </div>

        <button className="w-full bg-red-700 hover:bg-red-800 transition text-white text-lg font-medium py-3 mt-6 rounded-xl">
          افزودن به سبد خرید
        </button>
      </div>
      <BottomCourseBar />

    </div>
  );
}
