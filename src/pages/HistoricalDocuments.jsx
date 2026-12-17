
const documents = [
  {
    number: '01',
    category: 'Archival Collection',
    title: 'Quaid e Azam Papers Collection',
    period: '1892 to 1948',
    description:
      'A collection of correspondence between Muhammad Ali Jinnah, political leaders, the Muslim League and British officials during the Pakistan Movement.',
    source: 'National Archives of Pakistan',
    url: 'https://www.archives.gov.pk/MajorCollections.php',
  },
  {
    number: '02',
    category: 'Historical Records',
    title: 'Pakistan Movement Documents',
    period: '1906 to 1947',
    description:
      'Letters, articles, conference proceedings, resolutions and political writings connected with the Pakistan Movement.',
    source: 'National Archives Digital Library',
    url: 'https://www.chughtailibrary.com/digital_library/repository_detail.php?id=102055',
  },
  {
    number: '03',
    category: 'Official Catalogues',
    title: 'Quaid e Azam Papers Catalogues',
    period: 'Historical Archives',
    description:
      'Explore archival catalogues and collection lists that help researchers locate historical material.',
    source: 'National Archives of Pakistan',
    url: 'https://www.archives.gov.pk/Catalogs.php',
  },
  {
    number: '04',
    category: 'Digitized Records',
    title: 'Digitized Historical Records',
    period: 'Historical Documents',
    description:
      'Discover information about digitized records, microfilms, newspapers and oral archives preserved by the National Archives.',
    source: 'National Archives of Pakistan',
    url: 'https://www.archives.gov.pk/DigitizedRecords.php',
  },
]

function HistoricalDocuments() {
  return (
    <section
      id="documents"
      className="bg-[#fafaf6] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#ad8c49]">
          Preserving Our History
        </p>

        <h2 className="mb-6 font-serif text-4xl font-bold md:text-5xl">
          Historical Documents
        </h2>

        <p className="mb-14 max-w-3xl text-lg leading-8 text-[#66736a]">
          Explore archival collections, historical correspondence
          and records connected with Quaid e Azam and the
          Pakistan Movement.
        </p>

        <div className="grid gap-7 md:grid-cols-2">

          {documents.map((doc) => (
            <article
              key={doc.number}
              className="rounded-xl border border-[#e0ddcf] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-3xl font-bold text-[#bd9b51]">
                  {doc.number}
                </span>

                <span className="rounded-full bg-[#f0eee5] px-4 py-2 text-xs font-semibold text-[#80652f]">
                  {doc.category}
                </span>
              </div>

              <p className="mb-2 text-sm font-semibold text-[#ad8c49]">
                {doc.period}
              </p>

              <h3 className="mb-4 text-2xl font-bold text-[#183b2c]">
                {doc.title}
              </h3>

              <p className="mb-7 leading-8 text-gray-600">
                {doc.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e8e5dc] pt-5">
                <p className="text-sm font-medium text-gray-500">
                  {doc.source}
                </p>

                <a
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#ad8c49] hover:underline"
                >
                  Explore Record ↗
                </a>
              </div>
            </article>
          ))}

        </div>

        <div className="mt-12 rounded-xl bg-[#123c2b] p-8 text-white md:p-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#d6bd80]">
            Research and Learning
          </p>

          <h3 className="mb-4 font-serif text-3xl font-bold">
            Discover History Through Original Sources
          </h3>

          <p className="mb-7 max-w-2xl leading-8 text-white/70">
            Historical archives help students and researchers
            understand the events, decisions and correspondence
            behind the creation of Pakistan.
          </p>

          <a
            href="https://www.archives.gov.pk/"
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-md bg-[#d6bd80] px-6 py-3 font-semibold text-[#183b2c] hover:bg-white"
          >
            Visit National Archives ↗
          </a>
        </div>

      </div>
    </section>
  )
}

export default HistoricalDocuments
