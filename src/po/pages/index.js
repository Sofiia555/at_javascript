const ActivitiesPage = require('./activities.page');
const DietPage = require('./diet.page');
const FastingPage = require('./fasting.page');

function pages(name) {
  const items = {
    activities: new ActivitiesPage(),
    diet: new DietPage(),
    fasting: new FastingPage(),
  };
  return items[name.toLowerCase()];
}
/**
 * @param name {'activities' | 'diet' | 'fasting'}
 * @returns {ActivitiesPage | DietPage | FastingPage}
 */
module.exports = {
  ActivitiesPage,
  DietPage,
  FastingPage,
  pages,
};