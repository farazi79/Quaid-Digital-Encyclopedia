
function Biography() {
  return (
    <section
      id="biography"
      className="bg-[#fafaf6] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#ad8c49]">
          The Man Behind Pakistan
        </p>

        <h2 className="mb-6 font-serif text-4xl font-bold md:text-5xl">
          The Life of Quaid e Azam
        </h2>

        <p className="mb-12 max-w-3xl text-lg leading-9 text-[#66736a]">
          Muhammad Ali Jinnah was a lawyer, political leader
          and the founder of Pakistan. His life was marked by
          legal work, constitutional politics and leadership
          in the Pakistan Movement.
        </p>

        <div className="grid gap-6 md:grid-cols-2">

          <article className="rounded-xl border border-[#e8e5d9] bg-white p-8">
            <h3 className="mb-4 text-2xl font-bold">
              Early Life
            </h3>
            <p className="leading-8 text-[#66736a]">
              Muhammad Ali Jinnah was born on 25 December 1876
              in Karachi. He received his early education in
              Karachi before travelling to England.
            </p>
          </article>

          <article className="rounded-xl border border-[#e8e5d9] bg-white p-8">
            <h3 className="mb-4 text-2xl font-bold">
              Education and Legal Career
            </h3>
            <p className="leading-8 text-[#66736a]">
              Jinnah studied law in London and was called to
              the Bar in 1895. He later became a prominent
              lawyer in Bombay.
            </p>
          </article>

          <article className="rounded-xl border border-[#e8e5d9] bg-white p-8">
            <h3 className="mb-4 text-2xl font-bold">
              Political Journey
            </h3>
            <p className="leading-8 text-[#66736a]">
              Jinnah joined the All India Muslim League in
              1913 and became a leading figure in the political
              struggle for the rights of Muslims.
            </p>
          </article>

          <article className="rounded-xl border border-[#e8e5d9] bg-white p-8">
            <h3 className="mb-4 text-2xl font-bold">
              Leadership of Pakistan
            </h3>
            <p className="leading-8 text-[#66736a]">
              After the creation of Pakistan in 1947,
              Jinnah became the country's first Governor General.
              He served until his death in 1948.
            </p>
          </article>

        </div>

        <div className="mt-10 rounded-xl bg-[#123c2b] p-8 text-white">
          <h3 className="mb-3 text-2xl font-bold">
            Read Historical Records
          </h3>

          <p className="mb-5 leading-7 text-white/70">
            Learn more from official Pakistani historical sources.
          </p>

          <a
            href="https://fromjinnahtoquaid.gov.pk/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#d6bd80] hover:underline"
          >
            Visit Quaid i Azam Academy ↗
          </a>
        </div>

      </div>
    </section>
  )
}

export default Biography
