
const galleryImages = [
  {
    title: 'Official Portrait of Quaid e Azam',
    year: '1945',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Muhammad_Ali_Jinnah.png',
    source:
      'https://commons.wikimedia.org/wiki/File:Muhammad_Ali_Jinnah.png',
  },
  {
    title: 'Muhammad Ali Jinnah',
    year: 'Before 1948',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Mohammad_Ali_Jinnah.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Mohammad_Ali_Jinnah.jpg',
  },
  {
    title: 'Jinnah in 1945',
    year: '1945',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Jinnah.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Jinnah.jpg',
  },
  {
    title: 'Quaid e Azam, Historical Portrait',
    year: 'Before 1948',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Jinnah_portrait.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Jinnah_portrait.jpg',
  },
]

function Gallery() {
  return (
    <section id="gallery" className="bg-[#f0eee5] px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#ad8c49]">
          Moments from History
        </p>

        <h2 className="mb-6 font-serif text-4xl font-bold md:text-5xl">
          Historical Gallery
        </h2>

        <p className="mb-12 max-w-3xl text-lg leading-8 text-[#66736a]">
          Explore historical photographs of Muhammad Ali Jinnah
          and discover visual records of his life and leadership.
        </p>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {galleryImages.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="h-80 overflow-hidden bg-[#e5e1d5]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <p className="mb-2 text-sm font-semibold text-[#ad8c49]">
                  {item.year}
                </p>

                <h3 className="mb-4 text-lg font-bold text-[#183b2c]">
                  {item.title}
                </h3>

                <a
                  href={item.source}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-[#ad8c49] hover:underline"
                >
                  View Image Source ↗
                </a>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Gallery
