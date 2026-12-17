
const quotes = [
  {
    number: '01',
    quote: 'We are all citizens and equal citizens of one State.',
    date: '11 August 1947',
    topic: 'Equal Citizenship',
  },
  {
    number: '02',
    quote: 'You are free to go to your temples, you are free to go to your mosques.',
    date: '11 August 1947',
    topic: 'Religious Freedom',
  },
  {
    number: '03',
    quote: 'The first duty of a government is to maintain law and order.',
    date: '11 August 1947',
    topic: 'Good Governance',
  },
  {
    number: '04',
    quote: 'Bribery and corruption is a poison.',
    date: '11 August 1947',
    topic: 'Honesty',
  },
]

function Quotes() {
  return (
    <section id="quotes" className="bg-[#f0eee5] px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#ad8c49]">
          Words That Made History
        </p>

        <h2 className="mb-6 font-serif text-4xl font-bold md:text-5xl">
          Words of Quaid e Azam
        </h2>

        <p className="mb-12 max-w-3xl text-lg leading-8 text-[#66736a]">
          Selected excerpts from Quaid e Azam's historical
          presidential address to the First Constituent Assembly.
        </p>

        <div className="grid gap-6 md:grid-cols-2">

          {quotes.map((item) => (
            <article
              key={item.number}
              className="rounded-xl border border-[#e0ddcf] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="mb-5 text-4xl font-serif text-[#bd9b51]">
                “
              </p>

              <h3 className="mb-7 font-serif text-2xl font-bold leading-relaxed text-[#183b2c]">
                {item.quote}”
              </h3>

              <div className="border-t border-[#e8e5dc] pt-5">
                <p className="font-semibold text-[#ad8c49]">
                  {item.topic}
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  {item.date}
                </p>
              </div>
            </article>
          ))}

        </div>

        <div className="mt-10 text-center">
          <a
            href="https://na.gov.pk/en/content.php?id=74"
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-md bg-[#123c2b] px-7 py-3 font-semibold text-white hover:bg-[#245a40]"
          >
            Read Original Address ↗
          </a>
        </div>

      </div>
    </section>
  )
}

export default Quotes
