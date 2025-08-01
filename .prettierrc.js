module.exports = {
  singleQuote: true, // Use single quotes for strings
  trailingComma: 'all', // Add trailing commas wherever possible
  semi: true, // Use semicolons at the end of statements
  tabWidth: 2, // Indent with 2 spaces (you can use 4 if you prefer)
  printWidth: 100, // Maximum line width before line-wrapping
  bracketSpacing: true, // Add spaces inside object literals and JSX curly braces
  jsxBracketSameLine: false, // Put the > of a multi-line JSX element at the end of the last line
  arrowParens: 'always', // Always use parentheses with arrow functions
  endOfLine: 'auto', // Maintain consistent line endings (lf or crlf)

  // You can add more specific settings for different file types, e.g., overrides for JavaScript or TypeScript
  overrides: [
    {
      files: '*.js',
      options: {
        // Add specific settings for JavaScript files
      },
    },
    {
      files: '*.ts',
      options: {
        // Add specific settings for TypeScript files
      },
    },
    {
      files: '*.tsx',
      options: {
        // Add specific settings for TypeScript with JSX files
      },
    },
  ],
};
