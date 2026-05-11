import CardOffer from "./card-offer";
import FiltersBar from "./FiltersBar";
import { useOffers } from "../hook/useOffers";

type OffersProps = {
  selectedOfferId: string | null;
  onSelectOffer: (id: string) => void;
};

function Offers({ selectedOfferId, onSelectOffer }: OffersProps) {
  const { offers, loading } = useOffers();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <section className="flex h-full w-full flex-col gap-5">
      <FiltersBar />
      <div className="custom-scrollbar flex flex-1 flex-col gap-4 overflow-y-auto pr-1">
        {offers.map((offer) => (
          <CardOffer
            key={offer.id}
            {...offer}
            isSelected={selectedOfferId === offer.id}
            onSelect={onSelectOffer}
          />
        ))}
      </div>
    </section>
  );
}

export default Offers