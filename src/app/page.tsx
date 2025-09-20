// src/app/page.tsx
import React from "react";

export default function Page() {
  return (
    <div>
      {/* HERO / HOME */}
      <section id="home" className="relative">
        <img
          src="/gym.jpeg"
          alt="Gym Club Front"
          className="w-full h-[60vh] object-cover"
        />
        <div className="max-w-5xl mx-auto -mt-32 px-6">
          <div className="bg-white/90 rounded-2xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-extrabold">Welcome to Gym Club</h2>
              <p className="mt-4 text-gray-700">
                Fit banne ka asaan tareeqa — best trainers, flexible timings, aur
                modern equipment. Aaj hi join karein.
              </p>
              <div className="mt-6 flex gap-4">
                <a href="#contact" className="px-5 py-2 rounded-xl bg-blue-600 text-white font-medium shadow">
                  Join Now
                </a>
                <a href="#classes" className="px-5 py-2 rounded-xl border border-gray-300">
                  Our Classes
                </a>
              </div>
            </div>

            <div className="w-full md:w-64">
              <div className="bg-gray-100 rounded-xl p-4 text-center">
                <h3 className="font-semibold">Working Hours</h3>
                <p className="mt-2 text-sm text-gray-600">Mon - Sat: 6:00 AM - 11:00 PM</p>
                <p className="text-sm text-gray-600">Sun: 8:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold">About Gym Club</h2>
            <p className="mt-4 text-gray-700">
              Gym Club ek modern fitness centre hai jahan certified trainers aur
              personalized plans milte hain. Chahe aap beginner hon ya pro — humari team aapki madad karegi.
            </p>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>• Certified trainers</li>
              <li>• Cardio & Strength equipment</li>
              <li>• Group classes & Personal training</li>
            </ul>
          </div>
          <div>
            <img src="/gym-internal.jpeg" alt="Gym inside" className="w-full rounded-xl shadow-md object-cover h-64" />
          </div>
        </div>
      </section>

      {/* CLASSES */}
      <section id="classes" className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-2xl font-bold">Our Classes</h3>
          <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            <Card title="Cardio Blast" desc="High energy cardio sessions for fat burn." />
            <Card title="Strength Training" desc="Build muscle with guided workouts." />
            <Card title="Yoga & Stretch" desc="Flexibility, balance and recovery." />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold">Contact Us</h3>
        <div className="mt-6 grid md:grid-cols-2 gap-8 items-start">
          <form className="space-y-4">
            <input className="w-50 border rounded-lg px-4 py-2" placeholder="Name" />
            <input className="w-50 border rounded-lg px-4 py-2" placeholder="Email" />
            <input className="w-50 border rounded-lg px-4 py-2" placeholder="Phone" />
            <textarea className="w-50 border rounded-lg px-4 py-2" placeholder="Message" rows={4} />
            <button className="px-5 py-2 bg-blue-600 text-white rounded-lg">Send Message</button>
          </form>

          <div className="space-y-3 text-gray-700">
            <p><strong>Address:</strong> 123 Fitness Street, Your City</p>
            <p><strong>Phone:</strong> +92 300 1234567</p>
            <p><strong>Email:</strong> info@gymclub.com</p>
            <div className="mt-4">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=karachi&output=embed"
                className="w-full h-48 rounded-lg border"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}
