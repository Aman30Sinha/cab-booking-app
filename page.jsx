"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import { apiFetch } from "../../../lib/api";

export default function RiderRidesPage() {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    async function fetchRides() {
      try {
        const data = await apiFetch("/rides");
        setRides(data.rides);
      } catch (error) {
        console.error(error);
      }
    }

    fetchRides();
  }, []);

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "30px" }}>
        <h1>My Rides</h1>

        <div style={{ display: "grid", gap: "16px" }}>
          {rides.map((ride) => (
            <Link
              key={ride.id}
              href={`/rider/ride/${ride.id}`}
              style={{
                background: "#fff",
                padding: "18px",
                borderRadius: "14px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
              }}
            >
              <h3>Ride #{ride.id}</h3>
              <p>Name: {ride.name}</p>
              <p>
                {ride.pickup} → {ride.drop}
              </p>
              <p>Cab: {ride.cabType}</p>
              <p>Status: {ride.status}</p>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}