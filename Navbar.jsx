"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getUser, logout } from "../lib/authStore";

export default function Navbar() {
  const router = useRouter();
  const user = getUser();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <nav
      style={{
        background: "#111827",
        color: "#fff",
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Link href="/" style={{ color: "#fff", fontWeight: "bold" }}>
        Cab Booking App
      </Link>

      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <Link href="/">Home</Link>
        <Link href="/register">Register</Link>
        <Link href="/login">Login</Link>
        <Link href="/rider/book">Book Ride</Link>
        <Link href="/rider/rides">My Rides</Link>
        <Link href="/driver/dashboard">Driver Dashboard</Link>

        {user && (
          <button
            onClick={handleLogout}
            style={{
              background: "#ef4444",
              color: "#fff",
              border: "none",
              padding: "8px 12px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}