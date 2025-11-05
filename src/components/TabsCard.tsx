import { useState } from "react";

export default function TabsCard() {
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "پروفایل" },
    { id: "account", label: "حساب کاربری" },
    { id: "notifications", label: "اعلان‌ها" },
  ];

  return (
    <div className="bg-white p-4 h-64 rounded-2xl  shadow-md mt-6" dir="rtl">
      {/* Tabs Header */}
      <div className="mt-4">
        <div className="border-b border-gray-200 px-4 relative">
          <div role="tablist" className="flex gap-1 relative">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 border-b-2 ${
                  activeTab === tab.id
                    ? "text-blue-600 border-blue-600"
                    : "text-gray-600 border-transparent hover:text-gray-700"
                }`}
              >
                {tab.label}

                {/* Smooth underline highlight */}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 transition-all duration-300 ${
                    activeTab === tab.id
                      ? "opacity-100 scale-x-100"
                      : "opacity-0 scale-x-0"
                  }`}
                ></span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div role="tabpanel" className="mt-5 bg-white px-2">
        <div
          className={`transition-opacity duration-500 ${
            activeTab === "profile" ? "opacity-100" : "opacity-0 hidden"
          }`}
        >
          <p className="text-gray-700">
            این بخش مربوط به پروفایل شماست. می‌توانید اطلاعات شخصی خود را ویرایش
            کنید.
          </p>
        </div>

        <div
          className={`transition-opacity duration-500 ${
            activeTab === "account" ? "opacity-100" : "opacity-0 hidden"
          }`}
        >
          <p className="text-gray-700">
            اینجا تنظیمات حساب کاربری شما نمایش داده می‌شود.
          </p>
        </div>

        <div
          className={`transition-opacity duration-500 ${
            activeTab === "notifications" ? "opacity-100" : "opacity-0 hidden"
          }`}
        >
          <p className="text-gray-700">
            اینجا می‌توانید اعلان‌های خود را مشاهده یا مدیریت کنید.
          </p>
        </div>
      </div>
    </div>
  );
}
