const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 },
];

function analyzeSalary(minYears, teamPlayers) {
  let filtered = teamPlayers.filter(function (player) {
    return player.years >= minYears;
  });

  if (filtered.length == 0) {
    return {
      totalSalary: 0,
      highestPaid: null,
      lowestPaid: null,
    };
  }

  let totalSalary = filtered.reduce(function (sum, player) {
    return sum + player.salary;
  }, 0);

  let highestPaid = filtered.reduce(function (max, player) {
    if (player.salary > max.salary) {
      return player;
    }
    return max;
  });

  let lowestPaid = filtered.reduce(function (min, player) {
    if (player.salary < min.salary) {
      return player;
    }
    return min;
  });

  return {
    totalSalary: totalSalary,
    highestPaid: highestPaid,
    lowestPaid: lowestPaid,
  };
}

console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));
