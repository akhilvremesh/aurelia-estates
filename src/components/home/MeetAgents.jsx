function MeetAgents() {
  const agents = [
    {
      name: "Sophia Carter",
      role: "Senior Property Consultant",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
    },
    {
      name: "Daniel Wilson",
      role: "Luxury Home Specialist",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
    },
    {
      name: "Emma Johnson",
      role: "Investment Advisor",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
            Our Experts
          </p>

          <h2 className="text-5xl font-light mt-4">
            Meet Our Agents
          </h2>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Our experienced professionals are dedicated to helping you
            find the perfect luxury property.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">

          {agents.map((agent, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <img
                src={agent.image}
                alt={agent.name}
                className="w-full h-96 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold">
                  {agent.name}
                </h3>

                <p className="text-gray-500 mt-2">
                  {agent.role}
                </p>

                <button className="mt-6 border border-black px-6 py-3 hover:bg-black hover:text-white transition rounded-lg">
                  Contact Agent
                </button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default MeetAgents;