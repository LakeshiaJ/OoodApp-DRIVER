export const PRICING_CONFIG = {
  currency: "Ksh",
  categories: {
    basic: {
      name: "Basic",
      baseFare: 350,
      perMinute: 4,
      perKilometer: 35,
    },
    economy: {
      name: "Economy",
      baseFare: 350,
      perMinute: 4,
      perKilometer: 40,
    },
    comfort: {
      name: "Comfort",
      baseFare: 450,
      perMinute: 4,
      perKilometer: 60,
    },
    xl: {
      name: "XL",
      baseFare: 580,
      perMinute: 4,
      perKilometer: 100,
    },
  },
  rules: {
    cancellationFee: 50,
    waitTimeMinutes: 10,
  },
};