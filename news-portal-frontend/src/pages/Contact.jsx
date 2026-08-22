import { useState } from "react";
import toast from "react-hot-toast";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend endpoint required for contact; simulate submission.
    toast.success("Thanks! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="container-page py-12">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow text-center">Get in touch</p>
        <h1 className="mt-2 text-center text-4xl font-bold">Contact us</h1>
        <p className="mx-auto mt-3 max-w-lg text-center text-ink/60">
          Questions, tips, or feedback? Send us a message and the newsroom will
          respond.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {/* Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-brand/10 text-brand">
                <FiMail />
              </span>
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-sm text-ink/60">newsroom@dailyledger.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-brand/10 text-brand">
                <FiPhone />
              </span>
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-sm text-ink/60">+880 1234 567890</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-brand/10 text-brand">
                <FiMapPin />
              </span>
              <div>
                <h3 className="font-semibold">Office</h3>
                <p className="text-sm text-ink/60">Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-line p-6">
            <div>
              <label className="label">Name</label>
              <input
                className="input"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="label">Email</label>
              <input
                className="input"
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="label">Message</label>
              <textarea
                className="input min-h-[120px] resize-y"
                name="message"
                required
                value={form.message}
                onChange={handleChange}
              />
            </div>
            <button className="btn-primary w-full">Send message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
