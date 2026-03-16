const fs = require('fs');
let content = fs.readFileSync('src/imports/pasted_text/logo-38.svg', 'utf8');

content = content.replace(/fill="#7A7A7B"/g, 'style={{ fill: "var(--ds-t_third)" }}');
content = content.replace(/fill="#CACACB"/g, 'style={{ fill: "var(--ds-t_secondary)" }}');
content = content.replace(/fill="#FF5370"/g, 'style={{ fill: "var(--ds-t_error)" }}');

const componentCode = `import React from 'react';

export function Logo38() {
  return (
    ${content}
  );
}
`;

fs.writeFileSync('src/app/components/showcase/Logo38.tsx', componentCode);
console.log("Done");