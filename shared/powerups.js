// power-up catalog shared by shop, identity-service and game-service
const POWERUPS = {
  sonar_ping: {
    id: 'sonar_ping',
    name: 'Sonar Ping',
    price: 30,
    description: 'Press R during a puzzle: reveals the fish count for 2.5 seconds.',
  },
  air_tank: {
    id: 'air_tank',
    name: 'Air Tank',
    price: 45,
    description: 'Press Q mid-dive: instantly +25% oxygen.',
  },
  time_freeze: {
    id: 'time_freeze',
    name: 'Time Freeze',
    price: 60,
    description: 'Press E mid-dive: oxygen and creatures freeze for 5 seconds.',
  },
};

module.exports = { POWERUPS };
