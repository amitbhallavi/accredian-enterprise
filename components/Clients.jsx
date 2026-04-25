const clients = ['Reliance', 'HCL', 'IBM', 'LRIF', 'ADP', 'Bayer']

export default function Clients() {
  return (
    <section id="clients" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Our Proven Partnerships</h2>
        <p className="text-gray-500 text-sm mb-12">Successful Collaborations With the <span className="text-blue-600">Industry's Best</span></p>
        <div className="flex flex-wrap justify-center items-center gap-8">
          {clients.map((client) => (
            <div key={client} className="flex items-center justify-center w-32 h-16 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all">
              <span className="font-bold text-gray-600 text-sm">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
