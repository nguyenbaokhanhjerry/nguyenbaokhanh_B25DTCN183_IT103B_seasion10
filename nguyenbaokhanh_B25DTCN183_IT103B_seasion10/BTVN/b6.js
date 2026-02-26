const players = [
  {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15,
    matches: 34,
    yellowCards: 2,
  },
  {
    name: "Ronaldo",
    position: "Forward",
    age: 39,
    goals: 30,
    assists: 10,
    matches: 38,
    yellowCards: 4,
  },
  {
    name: "Neymar",
    position: "Forward",
    age: 32,
    goals: 18,
    assists: 20,
    matches: 32,
    yellowCards: 3,
  },
  {
    name: "De Bruyne",
    position: "Midfielder",
    age: 33,
    goals: 8,
    assists: 25,
    matches: 35,
    yellowCards: 1,
  },
  {
    name: "Kante",
    position: "Midfielder",
    age: 33,
    goals: 2,
    assists: 5,
    matches: 36,
    yellowCards: 0,
  },
  {
    name: "Van Dijk",
    position: "Defender",
    age: 33,
    goals: 5,
    assists: 3,
    matches: 33,
    yellowCards: 2,
  },
  {
    name: "Alisson",
    position: "Goalkeeper",
    age: 31,
    goals: 0,
    assists: 1,
    matches: 37,
    yellowCards: 0,
  },
];

function generateRankingReport(minMatches, players) {
  let filtered = players
    .map(function (player, index) {
      return { ...player, originalIndex: index };
    })
    .filter(function (player) {
      return player.matches >= minMatches;
    })
    .map(function (player) {
      let performance = (player.goals + player.assists) / player.matches;
      performance = Number(performance.toFixed(2));

      let efficiency = performance - (player.yellowCards / player.matches) * 10;
      efficiency = Number(efficiency.toFixed(2));

      return {
        ...player,
        performanceScore: performance,
        efficiencyScore: efficiency,
      };
    });

  let ranking = filtered.sort(function (a, b) {
    if (b.efficiencyScore !== a.efficiencyScore) {
      return b.efficiencyScore - a.efficiencyScore;
    }
    if (b.performanceScore !== a.performanceScore) {
      return b.performanceScore - a.performanceScore;
    }
    if (b.goals !== a.goals) {
      return b.goals - a.goals;
    }
    return a.originalIndex - b.originalIndex;
  });

  console.log("XẾP HẠNG ĐỘI BÓNG (từ " + minMatches + " trận trở lên)\n");

  for (let i = 0; i < ranking.length; i++) {
    console.log(
      i +
        1 +
        ". " +
        ranking[i].name +
        " - Efficiency: " +
        ranking[i].efficiencyScore +
        " | Performance: " +
        ranking[i].performanceScore +
        " | Goals: " +
        ranking[i].goals,
    );
  }

  console.log("\nTổng số cầu thủ xếp hạng:", ranking.length);

  if (ranking.length > 0) {
    console.log("Cầu thủ xuất sắc nhất:", ranking[0].name);

    let top3 = ranking.slice(0, 3);
    let avgEfficiency =
      top3.reduce(function (sum, player) {
        return sum + player.efficiencyScore;
      }, 0) / top3.length;

    console.log("Trung bình efficiency top 3:", avgEfficiency.toFixed(2));
  }
}

generateRankingReport(30, players);
