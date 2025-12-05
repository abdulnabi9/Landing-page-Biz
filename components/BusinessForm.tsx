import React from "react";
import { BusinessInfo } from "../types";
import { Loader2, Wand2 } from "lucide-react";

interface BusinessFormProps {
  info: BusinessInfo;
  setInfo: React.Dispatch<React.SetStateAction<BusinessInfo>>;
  onSubmit: () => void;
  isLoading: boolean;
}

export const BusinessForm: React.FC<BusinessFormProps> = ({
  info,
  setInfo,
  onSubmit,
  isLoading,
}) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setInfo((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Wand2 className="w-6 h-6 text-indigo-600" />
          Page Details
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Enter what you know. We'll handle the rest.
        </p>
      </div>

      <div className="space-y-4 flex-grow overflow-y-auto pr-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Business Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="business_name"
            value={info.business_name}
            onChange={handleChange}
            placeholder="e.g. Zyraz Fashion"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category / Industry
          </label>
          <input
            type="text"
            name="business_category"
            value={info.business_category}
            onChange={handleChange}
            placeholder="e.g. Clothing Brand, Coffee Shop"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            About the Business
          </label>
          <textarea
            name="about"
            value={info.about}
            onChange={handleChange}
            placeholder="Brief description of what you do..."
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
            disabled={isLoading}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Brand Colors
            </label>
            <input
              type="text"
              name="colors"
              value={info.colors}
              onChange={handleChange}
              placeholder="e.g. #000000, Gold"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              disabled={isLoading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Style / Vibe
            </label>
            <input
              type="text"
              name="style"
              value={info.style}
              onChange={handleChange}
              placeholder="e.g. Minimal, Playful"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              disabled={isLoading}
            />
          </div>
        </div>
      </div>

      <div className="pt-6 mt-4 border-t border-gray-100">
        <button
          onClick={onSubmit}
          disabled={isLoading || !info.business_name.trim()}
          className={`w-full py-3 px-6 rounded-lg font-semibold text-white shadow-md transition-all flex items-center justify-center gap-2
            ${
              isLoading || !info.business_name.trim()
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg active:transform active:scale-95"
            }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              Generate Landing Page
            </>
          )}
        </button>
      </div>
    </div>
  );
};
