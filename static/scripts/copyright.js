const year = new Date().getFullYear();

document.querySelector("#copyright").textContent = `
  Copyright (c) ${year === 2026 && year || `2026-${year}`} Senpolia Web Design. All Rights Reserved.
`;
