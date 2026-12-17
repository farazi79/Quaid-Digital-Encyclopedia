
const references = [
  {
    title: 'National Assembly of Pakistan',
    description: 'Official record of Quaid e Azam’s presidential address and parliamentary history.',
    type: 'Official Government Source',
    url: 'https://na.gov.pk/en/content.php?id=74',
  },
  {
    title: 'Quaid i Azam Academy',
    description: 'Historical research and educational material about Muhammad Ali Jinnah.',
    type: 'Historical Research',
    url: 'https://fromjinnahtoquaid.gov.pk/',
  },
  {
    title: 'National Archives of Pakistan',
    description: 'Historical collections, archival records and documents related to Pakistan.',
    type: 'Official Archives',
    url: 'https://www.archives.gov.pk/',
  },
  {
    title: 'Quaid e Azam Historic Quotes',
    description: 'Historical statements and quotations with their dates and context.',
    type: 'University Resource',
    url: 'https://jinnah150.qau.edu.pk/quotes.php',
  },
  {
    title: 'National Assembly History',
    description: 'Historical information about the first Constituent Assembly of Pakistan.',
    type: 'Official Parliamentary History',
    url: 'https://na.gov.pk/en/content.php?id=75',
  },
]

function References() {
  return (
    <section id="references" className="bg-[#fafaf6] px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#ad8c49]">
          Research and Verification
        </p>

        <h2 className="mb-6 font-serif text-4xl font-bold md:text-5xl">
          References and Sources
        </h2>

        <p className="mb-12 max-w-3xl text-lg leading-8 text-[#66736a]">
          This encyclopedia uses historical and institutional
          sources to help readers verify information and
          explore the history of Pakistan.
        </p>

        <div className="space-y-5">

          {references.map((item, index) => (
            <article
              key={item.title}
              className="flex flex-col gap-5 rounded-xl border border-[#e0ddcf] bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between"
            >
              <div className="flex gap-5">
                <span className="text-2xl font-bold text-[#bd9b51]">
                  0{index + 1}
                </span>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#ad8c49]">
                    {item.type}
                  </p>

                  <h3 className="mb-2 text-xl font-bold text-[#183b2c]">
                    {item.title}
                  </h3>

                  <p className="max-w-2xl leading-7 text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 font-semibold text-[#ad8c49] hover:underline"
              >
                Visit Source ↗
              </a>
            </article>
          ))}

        </div>

        <p className="mt-8 text-sm leading-7 text-gray-500">
          Historical photographs should also include their
          individual image credits and usage information.
          Dates and quotations should be checked against
          their original sources.
        </p>

      </div>
    </section>
  )
}

export default References
