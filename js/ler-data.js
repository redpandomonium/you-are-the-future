// Real numbers from Kapayou et al. 2022 (Agriculture and Human Values 40:65–82), checked against the article.
// Each number is that crop's yield in the Three Sisters as a share of its yield grown alone (Table 2, by weight).
// Corn was lost to smut and a storm, so the authors estimated its share at 50–75%; the page lets visitors pick within that range.
const LER_DATA = {
  crops: { corn: "Corn", beans: "Beans", squash: "Squash" },
  together: { beans: 0.090, squash: 0.694 },
  cornEstimate: { low: 0.50, high: 0.75, start: 0.60 }
};
