import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../components/Loader.jsx";
import Navbar from "../components/Navbar.jsx";
import { getUserById } from "../services/userService";

const ProfilePage = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { data } = await getUserById(id);
        setProfile(data.user);
      } catch (_error) {
        toast.error("Could not load profile");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [id]);

  if (loading) {
    return <Loader fullScreen text="Loading profile..." />;
  }

  if (!profile) {
    return (
      <main className="min-h-screen bg-mesh">
        <Navbar />
        <div className="mx-auto max-w-4xl p-6">
          <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500 shadow-soft">
            Profile not found.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-mesh">
      <Navbar />
      <section className="mx-auto max-w-4xl px-4 py-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
          <h1 className="text-2xl font-bold text-slate-900">{profile.name}</h1>
          <p className="mt-1 text-slate-600">{profile.email}</p>
          <div className="mt-4 flex gap-4 text-sm text-slate-700">
            <p>
              <span className="font-semibold">Followers:</span> {profile.followers.length}
            </p>
            <p>
              <span className="font-semibold">Following:</span> {profile.following.length}
            </p>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Joined: {new Date(profile.createdAt).toLocaleDateString()}
          </p>
        </div>
      </section>
    </main>
  );
};

export default ProfilePage;
