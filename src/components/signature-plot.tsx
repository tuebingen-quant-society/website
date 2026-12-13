import { content, type Locale } from "@/i18n";
import { dailyFactor, mulberry32 } from "@/lib/simulation";

const days = 126;
const width = 504;
const height = 270;

function pricePaths() {
  const random = mulberry32(20261213);
  return Array.from({ length: 25 }, () => {
    const prices = [100];
    for (let day = 0; day < days; day++) {
      prices.push(prices[day] * dailyFactor(random));
    }
    return prices;
  });
}

const paths = pricePaths();
const endpoint = paths[paths.length - 1][days];
const prices = paths.flat();
const low = Math.min(...prices);
const high = Math.max(...prices);
const ticks: number[] = [];
for (let value = Math.ceil(low / 20) * 20; value <= high; value += 20) {
  ticks.push(value);
}
const y = (price: number) => height * (high - price) / (high - low);

export function SignaturePlot({ locale }: { locale: Locale }) {
  const copy = content[locale].plot;
  return (
    <figure className="plot">
      <svg viewBox="-4 -10 552 290" role="img" aria-label={copy.ariaLabel}>
        <line x2={width} y1={y(100)} y2={y(100)} stroke="var(--rule-strong)" strokeDasharray="4 5" />
        {paths.map((series, index) => (
          <polyline
            key={index}
            points={series.map((price, day) => `${day * width / days},${y(price).toFixed(1)}`).join(" ")}
          />
        ))}
        <circle cx={width} cy={y(endpoint)} r="4.5" fill="var(--accent)" />
        {ticks.map((price) => (
          <text key={price} x={width + 12} y={y(price)} dy="0.35em">{price}</text>
        ))}
      </svg>
      <figcaption>{copy.hinweis}</figcaption>
    </figure>
  );
}
