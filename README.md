#    🔖 Smart Bookmark

Smart Bookmark is a simple full-stack web application that allows users to securely save and manage their personal bookmarks.

Users log in using Google OAuth and can add, view, and delete their bookmarks in real-time. Each user’s data is completely private and isolated.

---

## 🚀 Live Application

Production URL:  
👉 https://smart-bookmark-app-ruby-one.vercel.app/

---

## ✨ Features

- Google OAuth authentication (no email/password)
- Add bookmarks (Title + URL)
- Delete bookmarks
- Real-time updates across multiple tabs
- Private user data (Row Level Security enabled)
- Clean modern UI
- Deployed on Vercel

---

## 🛠 Tech Stack

**Frontend**
- Next.js (App Router)
- React
- Tailwind CSS

**Backend**
- Supabase
  - PostgreSQL database
  - Google OAuth Authentication
  - Realtime subscriptions
  - Row Level Security (RLS)

**Deployment**
- Vercel

---

## 🔐 Authentication

The app uses Supabase’s Google OAuth integration.

- On first login, Supabase automatically creates the user.
- No custom signup form is required.
- Sessions are handled securely by Supabase.

---

## 🗄 Database Structure

Each bookmark contains:

- `id`
- `title`
- `url`
- `user_id`
- `created_at`

Row Level Security ensures that:
auth.uid() = user_id

This guarantees that users can only see and manage their own bookmarks.

---

## ⚡ Real-Time Functionality

The application subscribes to Supabase Realtime updates.

If a bookmark is added or deleted in one browser tab, it instantly reflects in another open tab without refreshing the page.

---

## 🧪 Running Locally

# Clone the repository
# Install dependencies:

```bash
npm install

# Run development server:
npm run dev

# Open:
http://localhost:3000


🌍 Environment Variables

The following environment variables are required:

NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY

These are configured in Vercel for production deployment.

🚀 Deployment

The project is deployed on Vercel.
Connected GitHub repository
Automatic deployment on push to main
Environment variables configured in Vercel dashboard 

🐛 Challenges Faced
During development, I faced a few challenges:
OAuth redirect URL mismatch after deployment
Fixed by updating Supabase Site URL and Redirect URLs.
Ensuring private bookmark access
Implemented Row Level Security with proper policies.
Real-time synchronization
Used Supabase Realtime subscriptions to update UI instantly.
Cleaning URL after OAuth login
Handled hash fragment removal to keep URLs clean.

📈 Possible Improvements
If extended further, I would add:
Edit bookmark functionality
Search and filtering
Bookmark categories
Dark mode toggle
Improved animations 

📌 Conclusion

This project demonstrates full-stack integration using modern tools such as Next.js and Supabase, including authentication, database security, real-time features, and production deployment.


---

