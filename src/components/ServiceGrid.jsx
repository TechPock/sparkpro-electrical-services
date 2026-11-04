import ServiceCard from './ServiceCard'
import Reveal from './Reveal'

export default function ServiceGrid({ services, columns = 3 }) {
  return (
    <div
      className={`grid gap-6 ${
        columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
      }`}
    >
      {services.map((service, index) => (
        <Reveal key={service.slug} delay={index * 70} className="h-full">
          <ServiceCard service={service} index={index} />
        </Reveal>
      ))}
    </div>
  )
}
