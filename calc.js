#!/usr/bin/env node
/**
 * calc - Simple calculator CLI
 * Usage: calc <expression>
 */

const args = process.argv.slice(2);

if (!args[0] || args.includes('--help') || args.includes('-h')) {
  console.log(`calc 🦞 - Simple calculator

Usage: calc <expression>

Examples:
  calc 2+2
  calc "10 * 5"
  calc "sqrt(16)"
  calc "2^8"
`);
  process.exit(0);
}

const expr = args.join(' ').replace(/\^/g, '**');

try {
  // Allow only safe math
  if (!/^[0-9+\-*/(). sqrt%]+$/.test(expr.replace(/\*\*/g, ''))) {
    throw new Error('Invalid characters');
  }
  const result = Function('"use strict"; return (Math.' + expr + ')')();
  console.log(`= ${result}`);
} catch (e) {
  console.log('❌ Invalid expression');
}
