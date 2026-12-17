
const visionPoints = [
  {
    number: '01',
    title: 'Equality of Citizens',
    description:
      'Every citizen should have equal rights, privileges and responsibilities, regardless of religion, caste or community.',
  },
  {
    number: '02',
    title: 'Religious Freedom',
    description:
      'Citizens should be free to practise their religion and visit their places of worship.',
  },
  {
    number: '03',
    title: 'Justice and Fair Play',
    description:
      'Government decisions should be guided by justice, impartiality and fairness.',
  },
  {
    number: '04',
    title: 'Rule of Law',
    description:
      'The government should protect the life, property and religious beliefs of citizens.',
  },
  {
    number: '05',
    title: 'Public Welfare',
    description:
      'The well being of the people, especially the poor and disadvantaged, should receive attention.',
  },
  {
    number: '06',
    title: 'Honest Government',
    description:
      'Corruption, bribery and black marketing were identified as serious problems that needed to be addressed.',
  },
]

function Vision() {
  return (
    <section id="vision" className="bg-[#123c2b] px-6 py-24 text-white">

      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#d6bd80]">
          Principles and Ideas
        </p>

        <h2 className="mb-6 font-serif text-4xl font-bold md:text-5xl">
          The Vision of Quaid e Azam
        </h2>

        <p className="mb-14 max-w-3xl text-lg leading-8 text-white/70">
          Quaid e Azam's address to the Constituent Assembly
          on 11 August 1947 highlighted important principles
          for the new state of Pakistan.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {visionPoints.map((point) => (
            <article
              key={point.number}
              className="rounded-xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
            >
              <p className="mb-5 text-3xl font-bold text-[#d6bd80]">
                {point.number}
              </p>

              <h3 className="mb-4 text-xl font-bold">
                {point.title}
              </h3>

              <p className="leading-8 text-white/70">
                {point.description}
              </p>
            </article>
          ))}

        </div>

        <div className="mt-12 rounded-xl bg-[#d6bd80] p-8 text-[#183b2c]">

          <p className="mb-3 text-sm font-bold uppercase tracking-widest">
            Historical Reference
          </p>

          <h3 className="mb-4 text-2xl font-bold">
            Address to the First Constituent Assembly
          </h3>

          <p className="mb-6 leading-8">
            11 August 1947, Presidential Address by
            Muhammad Ali Jinnah.
          </p>

          <a
            href="https://na.gov.pk/en/content.php?id=74"
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-md bg-[#123c2b] px-6 py-3 font-semibold text-white hover:bg-[#245a40]"
          >
            Read Official Address ↗
          </a>

        </div>

      </div>
    </section>
  )
}

export default Vision
