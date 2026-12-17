
const speeches = [
  {
    date: '11 August 1947',
    title: 'Address to the First Constituent Assembly',
    location: 'Karachi, Pakistan',
    description:
      'In this presidential address, Jinnah discussed the responsibilities of the Constituent Assembly, the rule of law, equal citizenship and the protection of religious beliefs.',
    points: [
      'Protection of life, property and religious beliefs',
      'Equal citizenship under the State',
      'Justice and impartiality',
      'Responsibilities of government',
    ],
    source: 'National Assembly of Pakistan',
    url: 'https://na.gov.pk/en/content.php?id=74',
  },
]

function Speeches() {
  return (
    <section id="speeches" className="bg-[#fafaf6] px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#ad8c49]">
          Words That Made History
        </p>

        <h2 className="mb-5 font-serif text-4xl font-bold md:text-5xl">
          Speeches of Quaid e Azam
        </h2>

        <p className="mb-12 max-w-3xl text-lg leading-8 text-[#66736a]">
          Explore important historical addresses by Muhammad Ali Jinnah
          and understand the ideas discussed in them.
        </p>

        {speeches.map((speech) => (
          <article
            key={speech.date}
            className="rounded-2xl border border-[#e8e5d9] bg-white p-8 shadow-sm md:p-12"
          >
            <p className="mb-3 text-sm font-bold text-[#ad8c49]">
              {speech.date}
            </p>

            <h3 className="mb-3 font-serif text-2xl font-bold md:text-3xl">
              {speech.title}
            </h3>

            <p className="mb-6 text-sm text-gray-500">
              {speech.location}
            </p>

            <p className="mb-8 max-w-3xl leading-8 text-[#66736a]">
              {speech.description}
            </p>

            <h4 className="mb-4 text-xl font-bold">
              Main Themes
            </h4>

            <ul className="mb-8 grid gap-3 md:grid-cols-2">
              {speech.points.map((point) => (
                <li
                  key={point}
                  className="rounded-lg bg-[#f5f3eb] p-4 text-[#526358]"
                >
                  {point}
                </li>
              ))}
            </ul>

            <a
              href={speech.url}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-md bg-[#123c2b] px-6 py-3 font-semibold text-white transition hover:bg-[#245a40]"
            >
              Read Original Speech ↗
            </a>

            <p className="mt-5 text-xs text-gray-500">
              Source: {speech.source}
            </p>
          </article>
        ))}

      </div>
    </section>
  )
}

export default Speeches
