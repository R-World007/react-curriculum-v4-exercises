export default function SnackList() {
  const snacks = [
    { name: 'Pretzels', rank: 5 },
    { name: 'Popcorn', rank: 4 },
    { name: 'Chocolate', rank: 3 },
    { name: 'Cookies', rank: 2 },
    { name: 'Chips', rank: 1 },
  ];

  const rankedSnacks = snacks.toSorted((snackA, snackB) => {
    return snackA.rank - snackB.rank;
  });

  return (
    <ol>
      {rankedSnacks.map((snack) => (
        <li key={snack.name}>
          {snack.name} — rank #{snack.rank}
        </li>
      ))}
    </ol>
  );
}
