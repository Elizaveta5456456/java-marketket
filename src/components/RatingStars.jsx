export default function RatingStars({ value = 0, max = 5, size = 18 }) {
  const rounded = Math.round(Number(value) || 0);
  const stars = [];
  for (let i = 1; i <= max; i += 1) {
    const filled = i <= rounded;
    stars.push(
      <span
        key={i}
        aria-hidden="true"
        style={{
          color: filled ? '#f5a623' : '#ccc',
          fontSize: size,
          marginRight: 6
        }}
      >
        ★
      </span>
    );
  }
  return (
    <div className="stars" aria-label={`Рейтинг: ${rounded} из ${max}`}>
      {stars}
    </div>
  );
}


