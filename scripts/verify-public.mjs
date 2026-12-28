// Compatibilidad con el comando de publicación anterior.
if(!process.argv.includes('--public'))process.argv.push('--public');
await import('./check.mjs');
