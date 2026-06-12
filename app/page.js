import Footer from "./components/Footer";
import Header from "./components/Header";
import StudyWorkspace from "./components/StudyWorkspace";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <StudyWorkspace />
      <Footer />
    </main>
  );
}
