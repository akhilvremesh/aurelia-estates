function ContactForm() {
  return (
    <section className="mt-16 bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-semibold mb-6">
        Schedule a Viewing
      </h2>

      <form className="grid gap-6">
        <input
          type="text"
          placeholder="Full Name"
          className="border rounded-lg p-4 outline-none focus:ring-2 focus:ring-black"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="border rounded-lg p-4 outline-none focus:ring-2 focus:ring-black"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="border rounded-lg p-4 outline-none focus:ring-2 focus:ring-black"
        />

        <textarea
          rows="5"
          placeholder="Message"
          className="border rounded-lg p-4 outline-none focus:ring-2 focus:ring-black"
        ></textarea>

        <button
          className="bg-black text-white py-4 rounded-lg hover:bg-gray-800 transition"
        >
          Schedule Viewing
        </button>
      </form>
    </section>
  );
}

export default ContactForm;