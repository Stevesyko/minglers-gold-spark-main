import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/layout/site-layout";
import { BrandCard } from "@/components/ui/brand-card";
import { BrandButton } from "@/components/ui/brand-button";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";

type ProfileState = {
  displayName: string;
  age: string;
  location: string;
  bio: string;
};

const EMPTY_PROFILE: ProfileState = {
  displayName: "",
  age: "",
  location: "",
  bio: "",
};

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileState>(EMPTY_PROFILE);
  const [photos, setPhotos] = useState<(string | null)[]>(Array(6).fill(null));
  const [mainIndex, setMainIndex] = useState<number>(0);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;

      // Load profile row
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (!error && data) {
        setProfile({
          displayName: data.display_name ?? user.fullName ?? "",
          age: data.age ? String(data.age) : "",
          location: data.location ?? "",
          bio: data.bio ?? "",
        });
      } else {
        setProfile({
          displayName: user.fullName ?? "",
          age: "",
          location: "",
          bio: "",
        });
      }

      // Load up to 6 photos from storage
      const { data: objects } = await supabase.storage
        .from("profile-photos")
        .list(`${user.id}`, { limit: 6 });

      if (objects && objects.length > 0) {
        const urls: (string | null)[] = Array(6).fill(null);
        objects.slice(0, 6).forEach((obj, idx) => {
          const { data: urlData } = supabase.storage
            .from("profile-photos")
            .getPublicUrl(`${user.id}/${obj.name}`);
          urls[idx] = urlData.publicUrl;
        });
        setPhotos(urls);
        setMainIndex(0);
      }

      setLoading(false);
    };

    loadProfile();
  }, [user]);

  const handlePhotoChange = async (index: number, file?: File | null) => {
    if (!file || !user) return;
    const ext = file.name.split(".").pop();
    const filePath = `${user.id}/${index}.${ext}`;

    const { error } = await supabase.storage
      .from("profile-photos")
      .upload(filePath, file, { upsert: true });

    if (error) {
      alert("Unable to upload photo. Please try again.");
      return;
    }

    const { data } = supabase.storage
      .from("profile-photos")
      .getPublicUrl(filePath);

    setPhotos((prev) => {
      const next = [...prev];
      next[index] = data.publicUrl;
      return next;
    });

    if (photos.every((p) => !p)) {
      setMainIndex(index);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);

    const ageNumber = profile.age ? parseInt(profile.age, 10) : null;

    const { error } = await supabase.from("profiles").upsert(
      {
        id: user.id,
        display_name: profile.displayName || user.fullName,
        age: ageNumber,
        location: profile.location || null,
        bio: profile.bio || null,
      },
      { onConflict: "id" },
    );

    setSaving(false);

    if (error) {
      console.error(error);
      alert("Unable to save profile. Please try again.");
    } else {
      alert("Profile saved.");
    }
  };

  const mainPhoto =
    photos[mainIndex] ?? photos.find((p) => p !== null) ?? null;

  if (loading) {
    return (
      <SiteLayout>
        <div className="min-h-[60vh] flex items-center justify-center text-white/70">
          Loading profile...
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="px-4 md:px-6 py-10 max-w-6xl mx-auto space-y-8">
        <header className="space-y-2">
          <p className="text-xs tracking-[0.4em] text-gold uppercase">
            Profile
          </p>
          <h1 className="text-3xl md:text-4xl font-serif mt-1">
            Your Profile
          </h1>
          <p className="text-white/60 max-w-xl">
            This is how members see you in the lounge: headline photo on the
            left, story on the right.
          </p>
        </header>

        <BrandCard className="grid gap-8 md:grid-cols-[1.2fr_1fr] items-start">
          {/* Left: photo gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
              {mainPhoto ? (
                <img
                  src={mainPhoto}
                  alt="Main profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white/40 text-sm">
                  Add a photo to begin
                </span>
              )}
            </div>
            <div className="grid grid-cols-6 gap-2">
              {photos.map((photo, idx) => (
                <label
                  key={idx}
                  className={`aspect-square rounded-xl border flex items-center justify-center text-[11px] cursor-pointer transition ${
                    idx === mainIndex
                      ? "border-gold bg-gold/10"
                      : "border-white/15 hover:border-white/40"
                  }`}
                  onClick={() => photo && setMainIndex(idx)}
                >
                  {photo ? (
                    <img
                      src={photo}
                      alt={`Photo ${idx + 1}`}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <span className="text-white/50">+</span>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handlePhotoChange(idx, e.target.files?.[0] ?? null)
                    }
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Right: details form */}
          <form className="space-y-4" onSubmit={handleSave}>
            <div>
              <label className="text-[11px] uppercase tracking-[0.3em] text-white/60">
                Full Name
              </label>
              <input
                className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold"
                placeholder="Your name"
                value={profile.displayName}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, displayName: e.target.value }))
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] uppercase tracking-[0.3em] text-white/60">
                  Age
                </label>
                <input
                  type="number"
                  min={18}
                  className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold"
                  value={profile.age}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, age: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.3em] text-white/60">
                  City / Location
                </label>
                <input
                  className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="E.g. Nairobi, Kenya"
                  value={profile.location}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, location: e.target.value }))
                  }
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-[0.3em] text-white/60">
                About You
              </label>
              <textarea
                className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-gold"
                placeholder="Short headline about your lifestyle, values and what you're looking for."
                value={profile.bio}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, bio: e.target.value }))
                }
              />
            </div>
            <BrandButton
              className="mt-2"
              disabled={saving}
              isFullWidth={false}
              type="submit"
            >
              {saving ? "Saving..." : "Save Profile"}
            </BrandButton>
          </form>
        </BrandCard>
      </div>
    </SiteLayout>
  );
};

export default ProfilePage;

