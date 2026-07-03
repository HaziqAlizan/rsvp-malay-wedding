"use client";
import React, { useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "../../supabase"; // Safe absolute path alias

const mockEventData = {
  title: "Selina & Irfan",
  dateMalay: "Sabtu, 18 Oktober 2026",
  dateIslamic: "26 Rabiulakhir 1447H",
  time: "11:00 AM - 4:00 PM",
  location: "Dewan Anggerik, Kampung Melayu Baru, Rawang, Selangor",
  parentsSide: "Ibu & Bapa Pengantin Perempuan",
  parentsNames: "Encik Ahmad & Puan Aminah",
  story: "Dengan penuh rasa kesyukuran dan hormatnya, kami menjemput Tan Sri / Puan Sri / Datuk / Datin / Tuan / Puan / Encik / Cik ke majlis perkahwinan anakanda kami.",
};

export default function MelayuRSVPPage() {
  const params = useParams();
  const eventId = (params?.id as string) || "wedding-123";

  const [isOpen, setIsOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [attendance, setAttendance] = useState("hadir");
  const [pax, setPax] = useState("1");
  const [ucapan, setUcapan] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { error } = await supabase.from("rsvps").insert([
      {
        event_id: eventId,
        guest_name: guestName,
        guest_phone: guestPhone,
        attendance: attendance,
        pax: attendance === "hadir" ? pax : "0",
        ucapan: ucapan,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      alert("Ops! Sesuatu tidak kena. Sila cuba lagi.");
      console.error(error);
    } else {
      setSubmitted(true);
    }
  };

  if (!isOpen) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdf8f5] px-4 text-center relative overflow-hidden" 
           style={{ backgroundImage: "url('https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=1000&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-[#fdf8f5]/90 backdrop-blur-xs"></div>
        <div className="relative z-10 max-w-md w-full p-8 rounded-2xl bg-white/60 backdrop-blur-md border border-stone-200/60 shadow-xl space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500 font-medium">Majlis Perkahwinan</p>
          <h1 className="text-4xl sm:text-5xl font-serif tracking-wide text-stone-800 my-4">{mockEventData.title}</h1>
          <div className="w-12 h-[1px] bg-stone-300 mx-auto"></div>
          <button onClick={() => setIsOpen(true)} className="inline-block mt-8 px-6 py-3 rounded-full border border-stone-800 text-stone-800 tracking-widest text-xs uppercase hover:bg-stone-900 hover:text-white transition-all duration-500">
            Klik Di Sini Untuk Buka
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf4f0] flex items-center justify-center p-4 sm:p-10"
         style={{ backgroundImage: "url('https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=1000&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      <div className="absolute inset-0 bg-[#faf4f0]/85 pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-xl bg-white/95 rounded-3xl p-6 sm:p-12 shadow-2xl border border-stone-100 text-stone-800 text-center space-y-10">
        <div className="text-stone-400 font-serif text-xl tracking-widest">﷽</div>

        <section className="space-y-3">
          <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">Walimatul Urus</p>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-800">{mockEventData.title}</h2>
          <p className="text-xs text-stone-400 italic font-serif">{mockEventData.dateMalay} | {mockEventData.dateIslamic}</p>
        </section>

        <section className="max-w-md mx-auto space-y-4 text-sm font-light text-stone-600">
          <p className="font-medium text-stone-800">{mockEventData.parentsNames}</p>
          <p className="text-xs uppercase tracking-wider text-stone-400">({mockEventData.parentsSide})</p>
          <p className="text-xs sm:text-sm">{mockEventData.story}</p>
        </section>

        <section className="grid grid-cols-1 gap-6 border-y border-stone-100 py-8 my-4 text-sm font-light">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-stone-400 font-medium">Aturcara Majlis</p>
            <p className="text-stone-800 font-medium text-base">{mockEventData.time}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-stone-400 font-medium">Lokasi</p>
            <p className="text-stone-800 font-medium px-4">{mockEventData.location}</p>
          </div>
        </section>

        <section className="bg-[#fdfbfa] border border-stone-200/60 rounded-2xl p-6 sm:p-8 text-left space-y-6">
          <h3 className="text-center font-serif text-lg tracking-wide text-stone-800 border-b border-stone-100 pb-3">Sila Sahkan Kehadiran Anda</h3>
          
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm font-light">
              <div className="space-y-1.5">
                <label className="text-stone-500 font-medium uppercase tracking-wider text-[10px]">Nama Penuh</label>
                <input type="text" required value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Sila masukkan nama anda" className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 focus:outline-none" />
              </div>

              <div className="space-y-1.5">
                <label className="text-stone-500 font-medium uppercase tracking-wider text-[10px]">Nombor Telefon</label>
                <input type="tel" required value={guestPhone} onChange={(e) => setGuestPhone(e.target.value)} placeholder="Contoh: 0123456789" className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 focus:outline-none" />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button type="button" onClick={() => setAttendance("hadir")} className={`py-3 rounded-xl font-medium text-[11px] uppercase tracking-wider transition-all ${attendance === "hadir" ? "bg-stone-900 text-white" : "border border-stone-200 text-stone-400 bg-white"}`}>Sedia Hadir</button>
                <button type="button" onClick={() => setAttendance("tidak_hadir")} className={`py-3 rounded-xl font-medium text-[11px] uppercase tracking-wider transition-all ${attendance === "tidak_hadir" ? "bg-red-900 text-white" : "border border-stone-200 text-stone-400 bg-white"}`}>Tidak Hadir</button>
              </div>

              {attendance === "hadir" && (
                <div className="space-y-1.5">
                  <label className="text-stone-500 font-medium uppercase tracking-wider text-[10px]">Bilangan Pax</label>
                  <select value={pax} onChange={(e) => setPax(e.target.value)} className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 focus:outline-none">
                    <option value="1">1 Pax</option>
                    <option value="2">2 Pax</option>
                    <option value="3">3 Pax</option>
                    <option value="4">4 Pax</option>
                  </select>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-stone-500 font-medium uppercase tracking-wider text-[10px]">Ucapan & Doa Suci (Opsional)</label>
                <textarea rows={3} value={ucapan} onChange={(e) => setUcapan(e.target.value)} placeholder="Selamat pengantin baru..." className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 focus:outline-none resize-none" />
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-stone-900 text-white tracking-widest uppercase font-medium text-xs rounded-xl shadow-lg transition-all disabled:opacity-50">
                {isSubmitting ? "Menghantar..." : "Hantar Kehadiran"}
              </button>
            </form>
          ) : (
            <div className="text-center py-6 space-y-2">
              <div className="text-emerald-600 text-2xl">✨</div>
              <h4 className="font-serif text-stone-800 text-base">Terima Kasih Atas Respon Anda</h4>
              <p className="text-stone-500 font-light text-xs max-w-xs mx-auto">Kehadiran anda telah berjaya disimpan!</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}