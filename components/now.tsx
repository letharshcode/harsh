import { Split } from '@/components/split'
import { now } from '@/lib/config'

export function Exploring() {
  return (
    <section id="exploring" className="px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <p className="mono-label text-muted">(05) Currently exploring</p>
            <Split as="h2" text="Right now" className="display mt-8 block text-[clamp(2.2rem,6.4vw,6.8rem)]" />
          </div>
        </div>
        <ul className="md:col-span-7">
          {now.map((n) => (
            <li key={n.label} className="relative py-10">
              <span data-line className="absolute inset-x-0 top-0 h-px bg-border" />
              <p className="mono-label text-dim">{n.label}</p>
              <p data-fade className="mt-4 max-w-xl text-2xl leading-snug md:text-4xl">
                {n.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
