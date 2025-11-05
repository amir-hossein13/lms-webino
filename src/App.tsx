import { useState } from "react";
import CoursePriceCard from "./components/CoursePriceCard";
import CourseProgressCard from "./components/CourseProgressCard";
import InfoBadge from "./components/InfoBadge";
import TabsCard from "./components/TabsCard";
import { FaUserGraduate } from "react-icons/fa";

export default function App() {
  const [buyed, setBuyed] = useState(false);

  return (
    <div className="app-container">
      <div
        className=" flex sm:flex-col flex-col-reverse lg:flex-row justify-between gap-6 p-4 bg-gray-50 "
        dir="rtl"
      >
        {/* Left Section - Info Badges */}
        <div className="flex-1">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <InfoBadge
              label="تعداد دانشجو"
              value="۲,۱۴۰"
              icon={<FaUserGraduate />}
            />
            <InfoBadge
              label="تعداد دانشجو"
              value="۲,۱۴۰"
              icon={<FaUserGraduate />}
            />
            <InfoBadge
              label="تعداد دانشجو"
              value="۲,۱۴۰"
              icon={<FaUserGraduate />}
            />
            <InfoBadge
              label="تعداد دانشجو"
              value="۲,۱۴۰"
              icon={<FaUserGraduate />}
            />
            <InfoBadge
              label="تعداد دانشجو"
              value="۲,۱۴۰"
              icon={<FaUserGraduate />}
            />
          </div>
          <TabsCard />
        </div>

        {/* Right Section - Course Card + Related Courses */}
        <div className="w-full lg:w-1/3 flex flex-col justify-between">
          <div>{buyed ? <CoursePriceCard /> : <CourseProgressCard />}</div>
        </div>
      </div>
      <div className="mt-6 text-right">
        <h3 className="text-3xl  mb-4">دوره های مرتبط</h3>
        <div>something</div>
      </div>
    </div>
  );
}
