import React, { useState } from "react";
import { BusinessForm } from "./components/BusinessForm";
import { ResultViewer } from "./components/ResultViewer";
import { BusinessInfo, GeneratedLandingPage } from "./types";
import { generateLandingPage } from "./services/geminiService";
import { Layers, Sparkles } from "lucide-react";

const App: React.FC = () => {
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>({
    business_name: "",
    business_category: "",
    about: "",
    colors: "",
    style: "",
  });

  const [generatedResult, setGeneratedResult] = useState<GeneratedLandingPage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateLandingPage(businessInfo);
      setGeneratedResult(result);
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate landing page. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Landing Page Genie
            </h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:flex items-center gap-1">
             Powered by Gemini 2.5 <Sparkles className="w-3 h-3 text-yellow-500" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Input Form */}
          <div className="lg:col-span-4 lg:h-[calc(100vh-8rem)]">
            <BusinessForm
              info={businessInfo}
              setInfo={setBusinessInfo}
              onSubmit={handleGenerate}
              isLoading={isLoading}
            />
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Right Column: Output / Placeholder */}
          <div className="lg:col-span-8 lg:h-[calc(100vh-8rem)]">
            {generatedResult ? (
              <ResultViewer data={generatedResult} />
            ) : (
              <div className="h-full min-h-[400px] bg-white rounded-xl shadow-sm border border-gray-200 border-dashed flex flex-col items-center justify-center text-center p-8">
                <div className="bg-indigo-50 p-6 rounded-full mb-4 animate-pulse">
                  <Sparkles className="w-12 h-12 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Ready to Create Magic?
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Enter your business details on the left and watch as AI generates a professional, fully-coded landing page in seconds.
                </p>
                <div className="mt-8 flex gap-3">
                  <div className="h-2 w-16 bg-gray-100 rounded-full"></div>
                  <div className="h-2 w-24 bg-gray-100 rounded-full"></div>
                  <div className="h-2 w-12 bg-gray-100 rounded-full"></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
