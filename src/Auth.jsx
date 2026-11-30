import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { auth } from "./firebase";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "signup") {
        if (!name.trim()) {
          throw new Error("Please enter your name.");
        }

        const result = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

        await updateProfile(result.user, {
          displayName: name.trim()
        });
      } else {
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
      }
    } catch (err) {
      setError(
        err.code === "auth/email-already-in-use"
          ? "This email is already registered."
          : err.code === "auth/invalid-email"
          ? "Please enter a valid email."
          : err.code === "auth/weak-password"
          ? "Password must be at least 6 characters."
          : err.code === "auth/invalid-credential"
          ? "Incorrect email or password."
          : err.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(circle at top, #29164c, #080817 65%)",
      display: "grid",
      placeItems: "center",
      padding: 20,
      color: "white",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        width: "100%",
        maxWidth: 420,
        background: "#151428",
        border: "1px solid #ffffff20",
        borderRadius: 22,
        padding: 28,
        boxShadow: "0 20px 70px #0008"
      }}>
        <div style={{
          textAlign: "center",
          color: "#f2c96d",
          fontSize: 30,
          fontWeight: 800
        }}>
          ♛ THE STUDY HUB
        </div>

        <p style={{
          textAlign: "center",
          color: "#aaa6bd",
          fontSize: 12,
          letterSpacing: 2
        }}>
          PREPARE SMART. ACHIEVE EXCELLENCE.
        </p>

        <h2 style={{ textAlign: "center", marginTop: 30 }}>
          {mode === "login" ? "Welcome Back!" : "Create Account"}
        </h2>

        <p style={{
          textAlign: "center",
          color: "#aaa6bd",
          fontSize: 14
        }}>
          {mode === "login"
            ? "Login to continue your preparation."
            : "Join THE STUDY HUB and start learning."}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <input
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Full Name"
              style={inputStyle}
            />
          )}

          <input
            required
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email Address"
            style={inputStyle}
          />

          <input
            required
            type="password"
            minLength={6}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password (minimum 6 characters)"
            style={inputStyle}
          />

          {error && (
            <p style={{
              color: "#ff7777",
              fontSize: 13,
              lineHeight: 1.5
            }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: 15,
              marginTop: 12,
              border: 0,
              borderRadius: 12,
              color: "white",
              fontWeight: 800,
              background: "linear-gradient(110deg,#8050d4,#55339d)",
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "LOGIN"
              : "CREATE ACCOUNT"}
          </button>
        </form>

        <p style={{
          textAlign: "center",
          color: "#aaa6bd",
          fontSize: 14,
          marginTop: 24
        }}>
          {mode === "login"
            ? "New student? "
            : "Already registered? "}

          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setError("");
            }}
            style={{
              color: "#f2c96d",
              background: "none",
              border: 0,
              fontWeight: 700
            }}
          >
            {mode === "login" ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: 14,
  marginTop: 15,
  borderRadius: 11,
  border: "1px solid #ffffff25",
  background: "#0d0c1d",
  color: "white",
  outline: "none",
  boxSizing: "border-box"
};
