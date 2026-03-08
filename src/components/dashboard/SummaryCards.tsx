interface SummaryCardsProps {
  cards: { title: string; value: string }[];
}

const SummaryCards = ({ cards }: SummaryCardsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card, i) => (
        <div
          key={i}
          className="bg-card rounded-xl border border-border p-4 text-center"
        >
          <p className="text-sm text-muted-foreground mb-1">{card.title}</p>
          <p className="text-lg font-bold text-primary">{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
