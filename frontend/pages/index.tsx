import { Line } from 'react-chartjs-2';

export default function Home() {
  const data = {
    labels: Array.from({ length: 15 }, (_, i) => i + 1),
    datasets: [
      {
        label: 'RSI',
        data: [40, 45, 50, 48, 55, 60, 62, 65, 63, 66, 70, 68, 72, 75, 73],
        borderColor: 'blue',
        fill: false,
      },
    ],
  };

  return (
    <div>
      <h1>RSI Chart (Simulated)</h1>
      <Line data={data} />
    </div>
  );
}

