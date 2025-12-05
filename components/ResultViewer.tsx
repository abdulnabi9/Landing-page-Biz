import React, { useState } from "react";
import { GeneratedLandingPage } from "../types";
import { Code, Eye, Download, Copy, Check, ExternalLink } from "lucide-react";

interface ResultViewerProps {
  data: GeneratedLandingPage;
}

export const ResultViewer: React.FC<ResultViewerProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<"preview" | "code" | "analysis">("preview");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(data.full_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([data.full_code], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "landing-page.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-[800px] lg:h-full overflow-hidden">
      {/* Header / Tabs */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex space-x-1 bg-gray-200/50 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab("preview")}
            className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
              activeTab === "preview"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
              activeTab === "code"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Code className="w-4 h-4" />
            Code
          </button>
          <button
            onClick={() => setActiveTab("analysis")}
            className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
              activeTab === "analysis"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <ExternalLink className="w-4 h-4" />
            Details
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === "code" && (
            <button
              onClick={handleCopy}
              className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="Copy Code"
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </button>
          )}
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export HTML</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-grow overflow-hidden relative bg-gray-100">
        {activeTab === "preview" && (
          <iframe
            title="Generated Landing Page"
            srcDoc={data.full_code}
            className="w-full h-full border-none bg-white"
            sandbox="allow-scripts"
          />
        )}

        {activeTab === "code" && (
          <div className="h-full w-full overflow-auto bg-[#1e1e1e] p-4 code-scroll">
            <pre className="text-sm font-mono text-gray-300 whitespace-pre-wrap break-all">
              {data.full_code}
            </pre>
          </div>
        )}

        {activeTab === "analysis" && (
          <div className="h-full w-full overflow-auto p-6 bg-gray-50">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Overview</h3>
                <p className="text-gray-600">{data.preview_text}</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  AI Generated Additions
                </h3>
                <ul className="space-y-2">
                  {data.missing_info_added_by_ai.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="mt-1.5 w-1 h-1 bg-gray-400 rounded-full flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Recommendations
                </h3>
                <ul className="space-y-2">
                  {data.recommendations.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="mt-1.5 w-1 h-1 bg-gray-400 rounded-full flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
