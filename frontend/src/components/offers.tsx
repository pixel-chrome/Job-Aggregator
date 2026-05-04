import CardOffer, { type CardOfferProps } from "./card-offer";
import FiltersBar from "./FiltersBar";


const offers: CardOfferProps[] = [
  {
    title: "Data Engineer",
    company: "Alan • Paris, France • Remote",
    meta: "il y a 2h • Plein temps",
    tags: ["Python", "Airflow", "BigQuery", "dbt", "Docker"],
    match: "92%",
    isNew: true,
  },
  {
    title: "Data Engineer",
    company: "Alan • Paris, France • Remote",
    meta: "il y a 2h • Plein temps",
    tags: ["Python", "Airflow", "BigQuery", "dbt", "Docker"],
    match: "92%",
    isNew: true,
  },
  {
    title: "Data Engineer",
    company: "Alan • Paris, France • Remote",
    meta: "il y a 2h • Plein temps",
    tags: ["Python", "Airflow", "BigQuery", "dbt", "Docker"],
    match: "92%",
    isNew: true,
  },
  {
    title: "Backend Engineer",
    company: "Qonto • Paris, France • Hybrid",
    meta: "il y a 4h • Plein temps",
    tags: ["Go", "PostgreSQL", "Kubernetes", "AWS"],
    match: "88%",
  },
  {
    title: "DevOps Engineer",
    company: "Mirakl • Nantes, France • Remote",
    meta: "il y a 6h • Plein temps",
    tags: ["Terraform", "AWS", "Kubernetes", "CI/CD"],
    match: "85%",
  },
  {
    title: "Staff Software Engineer",
    company: "Doctolib • Paris, France • Hybrid",
    meta: "il y a 7h • Plein temps",
    tags: ["React", "TypeScript", "Node.js", "GraphQL"],
    match: "80%",
  },
];

function Offers() {
  return (
    <section className="flex h-full w-full flex-col gap-5">
      <FiltersBar />
      <div className="custom-scrollbar flex flex-1 flex-col gap-4 overflow-y-auto pr-1">
        {offers.map((offer, index) => (
          <CardOffer key={offer.title} {...offer} isActive={index === 0} />
        ))}
      </div>
    </section>
  );
}

export default Offers