import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
  signInWithPopup
} from "firebase/auth";

import { auth, googleProvider } from "../services/firebase";
import { useNavigate } from "react-router-dom";

// Icons
import { MdEmail, MdLock, MdPerson } from "react-icons/md";
import { FiArrowRight } from "react-icons/fi";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false); // ✅ added

  const nav = useNavigate();

  // 🔥 REGISTER WITH EMAIL
  const register = async () => {
    if (!name || !email || !pass || !confirm) {
      alert("Please fill all fields");
      return;
    }

    if (pass !== confirm) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true); // ✅ start loader

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        pass
      );

      await updateProfile(userCredential.user, {
        displayName: name,
      });

      await sendEmailVerification(userCredential.user);

      alert("✅ Verification email sent! Check your inbox.");

      nav("/");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false); // ✅ stop loader
    }
  };

  // 🔥 GOOGLE SIGNUP
  const googleSignup = async () => {
    setLoading(true); // ✅ start loader
    try {
      const res = await signInWithPopup(auth, googleProvider);

      if (res.user) {
        nav("/home");
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false); // ✅ stop loader
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0f172a]">

      {/* LEFT SIDE */}
      <div
        className="hidden md:flex w-1/2 relative bg-cover bg-center"
        style={{ backgroundImage: "url('/your-image.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/70 to-purple-700/70 backdrop-blur-sm"></div>

        <div className="relative z-10 p-10 text-white flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-white/20 p-2 rounded-lg">📘</div>
            <h1 className="text-xl font-semibold">StudySync</h1>
          </div>

          <h2 className="text-4xl font-bold leading-tight">
            Join and start learning
          </h2>
          <p className="mt-4 text-white/80 max-w-sm">
            Create an account and collaborate with others.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-1 items-center justify-center px-6 py-10">

        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl">

          <h2 className="text-3xl font-bold text-white">Create account</h2>
          <p className="text-gray-400 mb-6">
            Sign up to get started
          </p>

          {/* NAME */}
          <div className="mb-4">
            <label className="text-sm text-gray-400">Full Name</label>
            <div className="flex items-center mt-1 border border-gray-600 rounded-lg px-3">
              <MdPerson className="text-gray-400 mr-2" />
              <input
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 bg-transparent text-white focus:outline-none"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="mb-4">
            <label className="text-sm text-gray-400">Email Address</label>
            <div className="flex items-center mt-1 border border-gray-600 rounded-lg px-3">
              <MdEmail className="text-gray-400 mr-2" />
              <input
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-transparent text-white focus:outline-none"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <label className="text-sm text-gray-400">Password</label>
            <div className="flex items-center mt-1 border border-gray-600 rounded-lg px-3">
              <MdLock className="text-gray-400 mr-2" />
              <input
                type="password"
                placeholder="Enter password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className="w-full p-3 bg-transparent text-white focus:outline-none"
              />
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="mb-4">
            <label className="text-sm text-gray-400">Confirm Password</label>
            <div className="flex items-center mt-1 border border-gray-600 rounded-lg px-3">
              <MdLock className="text-gray-400 mr-2" />
              <input
                type="password"
                placeholder="Confirm password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full p-3 bg-transparent text-white focus:outline-none"
              />
            </div>
          </div>

          {/* REGISTER BUTTON */}
          <button
            onClick={register}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 text-white py-3 rounded-lg font-medium transition"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="4" fill="none" />
              </svg>
            ) : (
              <>Create Account <FiArrowRight /></>
            )}
          </button>

          {/* DIVIDER */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-700"></div>
            <span className="px-3 text-gray-400 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-700"></div>
          </div>

          {/* GOOGLE SIGNUP */}
          <button
            onClick={googleSignup}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 border border-gray-600 hover:bg-white/10 text-white py-3 rounded-lg transition"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="4" fill="none" />
              </svg>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.69 1.22 9.18 3.6l6.84-6.84C35.91 2.73 30.37 0 24 0 14.61 0 6.54 5.48 2.69 13.44l7.98 6.2C12.44 13.5 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.1 24.5c0-1.63-.15-3.2-.43-4.7H24v9h12.4c-.54 2.9-2.16 5.35-4.6 7l7.2 5.6C43.98 37.2 46.1 31.4 46.1 24.5z"/>
                  <path fill="#FBBC05" d="M10.67 28.64A14.5 14.5 0 0 1 9.5 24c0-1.6.28-3.14.77-4.56l-7.98-6.2A23.93 23.93 0 0 0 0 24c0 3.9.94 7.6 2.61 10.76l8.06-6.12z"/>
                  <path fill="#34A853" d="M24 48c6.37 0 11.72-2.1 15.63-5.7l-7.2-5.6c-2 1.35-4.56 2.15-8.43 2.15-6.26 0-11.56-4-13.47-9.64l-8.06 6.12C6.54 42.52 14.61 48 24 48z"/>
                </svg>
                Sign up with Google
              </>
            )}
          </button>

          <p className="text-gray-400 text-sm mt-6 text-center">
            Already have an account?{" "}
            <span
              onClick={() => nav("/")}
              className="text-purple-400 cursor-pointer"
            >
              Login
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}