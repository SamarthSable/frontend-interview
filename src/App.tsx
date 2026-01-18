import { useState } from "react";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50">

        <Navbar />

        <main className="flex-1 p-4 md:p-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[35%_65%] gap-6">

            {/* LEFT PANEL – SCROLLABLE */}
            <section className="bg-white rounded-xl shadow-sm border h-[calc(100vh-90px)] flex flex-col">
              <div className="p-4 border-b">
                <h1 className="text-xl font-semibold text-gray-800">
                  Latest Blogs
                </h1>
              </div>

              <div className="flex-1 overflow-y-auto p-3">
                <BlogList onSelect={setSelectedId} />
              </div>
            </section>

            {/* RIGHT PANEL – STICKY CONTENT */}
            <section className="bg-white rounded-xl shadow-sm border h-[calc(100vh-90px)]">
              <div className="h-full overflow-hidden">
                <div className="h-full p-5">
                  <BlogDetail id={selectedId} />
                </div>
              </div>
            </section>

          </div>
        </main>

        <Footer />

      </div>
    </ErrorBoundary>
  );
}

export default App;
