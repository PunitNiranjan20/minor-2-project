import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import ConfessionCard from "../components/ConfessionCard.jsx";
import ConfessionForm from "../components/ConfessionForm.jsx";
import Loader from "../components/Loader.jsx";
import Navbar from "../components/Navbar.jsx";
import { fetchConfessions } from "../services/confessionService";

const HomePage = () => {
  const [confessions, setConfessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadConfessions = async () => {
    try {
      const { data } = await fetchConfessions();
      setConfessions(data.confessions);
    } catch (_error) {
      toast.error("Could not load confessions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadConfessions();
  }, []);

  return (
    <main className="min-h-screen bg-mesh">
      <Navbar />
      <section className="mx-auto max-w-4xl px-4 py-6">
        <ConfessionForm onCreated={loadConfessions} />

        <div className="mt-5 space-y-4">
          {loading ? (
            <Loader text="Fetching confessions..." />
          ) : confessions.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500 shadow-soft">
              No confessions yet. Be the first one.
            </p>
          ) : (
            confessions.map((confession) => (
              <ConfessionCard key={confession._id} confession={confession} onRefresh={loadConfessions} />
            ))
          )}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
