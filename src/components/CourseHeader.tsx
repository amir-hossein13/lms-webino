export default function CourseHeader() {
  return (
    <div className="flex flex-col items-center gap-4 bg-white p-4 rounded-2xl shadow-md w-full">
      {/* Course Image */}
      <div className="w-full h-auto rounded-xl overflow-hidden shrink-0">
        <img
          src="/test.jpg"
          alt="Bootstrap Course"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Course Title */}
      <h2 className="text-2xl font-bold text-gray-800">دوره جامع Bootstrap</h2>
    </div>
  );
}
