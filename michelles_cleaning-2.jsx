import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Home, Calendar, Package, Building2, WashingMachine } from "lucide-react";

function updateForm(prev, name, value) {
  return { ...prev, [name]: value };
}

function VacuumIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="10" y="20" width="44" height="28" rx="6" ry="6" fill="currentColor" opacity="0.15" />
      <rect x="10" y="20" width="44" height="28" rx="6" ry="6" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="20" cy="34" r="4" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="44" cy="34" r="4" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="28" y="12" width="8" height="12" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

function runTests(services) {
  const expectedTitles = [
    "Weekly or Bi-Weekly Cleaning",
    "Monthly Cleaning",
    "Move-In / Move-Out Cleaning",
    "Airbnb Cleaning",
    "Deep Cleaning",
    "Laundry Service",
  ];
  const tests = [];
  tests.push({ name: "services length", passed: services.length === 6, details: `length=${services.length}` });
  tests.push({ name: "all expected titles present", passed: expectedTitles.every((t) => services.find((s) => s.title === t)), details: JSON.stringify(services.map((s) => s.title)) });
  tests.push({ name: "icons defined", passed: services.every((s) => !!s.icon), details: "icons truthy" });
  const base = { name: "", email: "", message: "" };
  const after = updateForm(base, "name", "Michelle");
  tests.push({ name: "updateForm updates name", passed: after.name === "Michelle" && after.email === "" && after.message === "", details: JSON.stringify(after) });
  tests.push({ name: "updateForm immutability", passed: base.name === "" && base.email === "" && base.message === "", details: JSON.stringify(base) });
  tests.push({ name: "VacuumIcon component exists", passed: typeof VacuumIcon === "function", details: typeof VacuumIcon });
  const vacEl = VacuumIcon({ className: "w-10 h-10" });
  tests.push({ name: "VacuumIcon renders element", passed: typeof vacEl === "object" && vacEl !== null, details: vacEl ? "ok" : "null" });
  tests.push({ name: "service titles unique", passed: new Set(services.map((s) => s.title)).size === services.length, details: `${new Set(services.map((s) => s.title)).size}/${services.length}` });
  tests.push({ name: "icon className contains size", passed: services.every((s) => s.icon && s.icon.props && typeof s.icon.props.className === "string" && s.icon.props.className.includes("w-10")), details: services.map((s) => s.icon && s.icon.props && s.icon.props.className).join(",") });
  return tests;
}

export default function CleaningBusinessSite() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const handleChange = (e) => { setForm((prev) => updateForm(prev, e.target.name, e.target.value)); };
  const handleSubmit = (e) => { e.preventDefault(); alert("Thank you! We’ll reach out with a quote soon."); };

  const services = [
    { title: "Weekly or Bi-Weekly Cleaning", desc: "Covers all the essentials—dusting, vacuuming, wiping surfaces, and tidying up each room. As a one-woman operation, I learn your specific needs and remember the little details, so each visit is consistent and thorough. You’ll come home to a fresh, spotless space, giving you more time to relax and enjoy your day.", icon: <Calendar className="w-10 h-10 text-pink-500" /> },
    { title: "Monthly Cleaning", desc: "Monthly cleaning ensures your home stays comfortable and fresh. I focus on all the main areas to maintain cleanliness and make sure your space feels welcoming.", icon: <Home className="w-10 h-10 text-blue-500" /> },
    { title: "Move-In / Move-Out Cleaning", desc: "Make moving easier with a thorough cleaning. I cover every corner to leave your old home spotless or prepare your new home for a fresh start.", icon: <Package className="w-10 h-10 text-green-500" /> },
    { title: "Airbnb Cleaning", desc: "Reliable cleaning for hosts to impress guests. I make sure your rental is pristine, welcoming, and guest-ready every time.", icon: <Building2 className="w-10 h-10 text-purple-500" /> },
    { title: "Deep Cleaning", desc: "When a regular tidying isn’t enough, my deep cleaning service goes above and beyond. I roll up my sleeves and scrub those overlooked spots—baseboards, blinds, inside the oven, and behind furniture—leaving no speck of dust behind. It’s a top-to-bottom refresh for your home. **A deep cleaning is required before a standard cleaning schedule.**", icon: <VacuumIcon className="w-10 h-10 text-yellow-500" /> },
    { title: "Laundry Service", desc: "Pick-up & Delivery: We pick up your laundry, wash, dry, and return it folded and ready to put away. Enjoy more free time while your laundry is handled with care.", icon: <WashingMachine className="w-10 h-10 text-red-500" /> }
  ];

  const testResults = runTests(services);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-yellow-100 to-blue-100 text-black">
      <header className="bg-gradient-to-r from-green-400 to-blue-400 text-black shadow-lg p-8 text-center">
        <h1 className="text-4xl font-extrabold drop-shadow-md">Michelle's Cleaning Services</h1>
        <p className="text-lg mt-2">Making homes fresh, clean, and stress-free in Pinellas County, Florida</p>
      </header>

      <section className="max-w-4xl mx-auto py-12 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-3xl font-bold mb-4">Meet Michelle</h2>
          <p className="text-lg leading-relaxed">
            Hi! I'm Michelle — a proud family woman and small business owner right here in Pinellas County. I started Michelle's Cleaning Services to bring reliable, detail-oriented, and affordable cleaning to local families and businesses. Supporting my community is at the heart of everything I do.
          </p>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto p-8 grid md:grid-cols-2 gap-8">
        {services.map((service, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
            <Card className="rounded-2xl shadow-xl hover:shadow-2xl transition bg-white border border-gray-100">
              <CardContent className="p-6 flex items-start space-x-4">
                <motion.div className="flex-shrink-0" whileHover={{ scale: 1.1, rotate: 3 }} transition={{ type: "spring", stiffness: 120, damping: 18 }}>
                  {service.icon}
                </motion.div>
                <div>
                  <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
                  <p>{service.desc}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="bg-white py-12 shadow-inner">
        <div className="max-w-xl mx-auto p-6">
          <h2 className="text-3xl font-bold mb-6 text-center">Request a Quote</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required className="p-3 border-2 rounded-xl" />
            <Input name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required className="p-3 border-2 rounded-xl" />
            <Textarea name="message" placeholder="Your Message" value={form.message} onChange={handleChange} required className="p-3 border-2 rounded-xl" />
            <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl">Send Request</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
