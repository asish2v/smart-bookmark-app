"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/src/lib/supabase";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setUser(data.session.user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) setUser(session.user);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) fetchBookmarks();
  }, [user]);

  async function fetchBookmarks() {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", user.id);

    setBookmarks(data || []);
  }

  async function login() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    });
  }

  async function logout() {
    await supabase.auth.signOut();
    setUser(null);
  }

  async function addBookmark() {
    if (!title || !url) return;

    await supabase.from("bookmarks").insert([
      { title, url, user_id: user.id },
    ]);

    setTitle("");
    setUrl("");
    fetchBookmarks();
  }

  async function deleteBookmark(id: number) {
    await supabase.from("bookmarks").delete().eq("id", id);
    fetchBookmarks();
  }

  /* ================= LOGIN SCREEN ================= */

  if (!user)
    return (
      <div className="main-bg">
        <div className="glass-container login-center">
          <h1 className="center-title">🔖 Smart Bookmark</h1>

          <button className="google-btn" onClick={login}>
            Sign in with Google
          </button>
        </div>
      </div>
    );

  /* ================= DASHBOARD ================= */

  return (
    <div className="main-bg">
      <div className="glass-container">

        {/* CENTER TITLE */}
        <div className="top-title">
          <h1>🔖 Smart Bookmark</h1>
        </div>

        {/* USER SECTION RIGHT */}
        <div className="user-section">
          <p>Logged in as</p>
          <strong>{user.email}</strong>
          <button onClick={logout}>Logout</button>
        </div>

        {/* INPUTS */}
        <div className="input-row">
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button onClick={addBookmark}>Add</button>
        </div>

        {/* GRID */}
        <div className="grid">
          {bookmarks.map((b) => (
            <div key={b.id} className="card">
              <button
                className="delete"
                onClick={() => deleteBookmark(b.id)}
              >
                🗑
              </button>

              <h3>{b.title}</h3>
              <a href={b.url} target="_blank">
                {b.url}
              </a>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
