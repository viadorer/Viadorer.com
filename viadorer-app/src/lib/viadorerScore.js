/**
 * Viadorer Score System
 * 
 * 4 dimenze hodnocení (1-10):
 * - Match: Sedí realita popisu?
 * - Vibe: Atmosféra, pocit
 * - Value: Poměr cena/zážitek
 * - Reliability: Konzistence, spolehlivost
 * 
 * Váhy:
 * - Match: 30%
 * - Vibe: 30%
 * - Value: 25%
 * - Reliability: 15%
 */

const WEIGHTS = {
  match: 0.30,
  vibe: 0.30,
  value: 0.25,
  reliability: 0.15,
};

/**
 * Vypočítá celkové Viadorer skóre
 * 
 * @param {Object} scores - { match, vibe, value, reliability }
 * @returns {number} - Celkové skóre 1-10
 */
export function calculateOverallScore(scores) {
  const { match = 8, vibe = 8, value = 8, reliability = 8 } = scores;
  
  const overall = 
    (match * WEIGHTS.match) +
    (vibe * WEIGHTS.vibe) +
    (value * WEIGHTS.value) +
    (reliability * WEIGHTS.reliability);
  
  return Math.round(overall * 10) / 10; // Zaokrouhlit na 1 desetinné místo
}

/**
 * Aktualizuje skóre místa na základě nové recenze
 * 
 * @param {Object} currentScores - Aktuální skóre místa
 * @param {Object} newReview - Nová recenze od uživatele
 * @param {number} reviewCount - Počet recenzí před touto
 * @returns {Object} - Nové skóre
 */
export function updateScoresWithReview(currentScores, newReview, reviewCount) {
  // Exponenciální průměr - novější recenze mají větší váhu
  const alpha = Math.min(0.3, 1 / (reviewCount + 1));
  
  const newScores = {
    match: currentScores.match * (1 - alpha) + newReview.match * alpha,
    vibe: currentScores.vibe * (1 - alpha) + newReview.vibe * alpha,
    value: currentScores.value * (1 - alpha) + newReview.value * alpha,
    // Reliability se počítá jinak - z no-shows, stížností atd.
    reliability: currentScores.reliability,
  };
  
  return {
    ...newScores,
    overall: calculateOverallScore(newScores),
  };
}

/**
 * Kontroluje, zda místo splňuje minimální standardy pro Top 30
 * 
 * Pravidla:
 * - Průměr min. 8.2
 * - Žádná metrika pod 7.5
 */
export function meetsTop30Standards(scores) {
  const { match, vibe, value, reliability } = scores;
  const overall = calculateOverallScore(scores);
  
  const minScore = Math.min(match, vibe, value, reliability);
  
  return {
    passes: overall >= 8.2 && minScore >= 7.5,
    overall,
    minScore,
    issues: [
      overall < 8.2 && `Celkové skóre ${overall} je pod 8.2`,
      match < 7.5 && `Match skóre ${match} je pod 7.5`,
      vibe < 7.5 && `Vibe skóre ${vibe} je pod 7.5`,
      value < 7.5 && `Value skóre ${value} je pod 7.5`,
      reliability < 7.5 && `Reliability skóre ${reliability} je pod 7.5`,
    ].filter(Boolean),
  };
}

/**
 * Formátuje skóre pro zobrazení
 */
export function formatScore(score) {
  if (score >= 9.0) return { label: 'Výjimečné', color: 'gold' };
  if (score >= 8.5) return { label: 'Skvělé', color: 'bordo' };
  if (score >= 8.0) return { label: 'Velmi dobré', color: 'green' };
  if (score >= 7.5) return { label: 'Dobré', color: 'gray' };
  return { label: 'Pod standardem', color: 'red' };
}

/**
 * Generuje textový popis skóre pro UI
 */
export function getScoreDescription(dimension, score) {
  const descriptions = {
    match: {
      high: 'Přesně odpovídá popisu',
      medium: 'Většinou sedí',
      low: 'Odlišné od očekávání',
    },
    vibe: {
      high: 'Perfektní atmosféra',
      medium: 'Příjemné prostředí',
      low: 'Atmosféra mohla být lepší',
    },
    value: {
      high: 'Výborný poměr cena/zážitek',
      medium: 'Férová cena',
      low: 'Drahé na to, co dostaneš',
    },
    reliability: {
      high: 'Vždy spolehlivé',
      medium: 'Občas drobné problémy',
      low: 'Nespolehlivé',
    },
  };
  
  const level = score >= 8.5 ? 'high' : score >= 7.5 ? 'medium' : 'low';
  return descriptions[dimension]?.[level] || '';
}
