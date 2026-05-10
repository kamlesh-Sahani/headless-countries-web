import CodeBlock from '@/components/CodeBlock';

export default function Introduction() {
  return (
    <div className="markdown">
      <h1>Introduction</h1>
      <p className="subtitle">
        Welcome to the documentation for <strong>headless-countries</strong>. This package provides massive, lightweight, and headless utility data for all 247 recognized world countries and territories.
      </p>
      <p>
        Unlike other libraries, this package has <strong>zero UI dependencies</strong>. You bring your own UI frameworks (React, Vue, Svelte, or Vanilla JS) and use this data to power your selectors, inputs, and business logic.
      </p>

      <h2>Installation</h2>
      <CodeBlock language="bash" code="npm install headless-countries" />
      <CodeBlock language="bash" code="yarn add headless-countries" />

      <h2>Why use this?</h2>
      <ul>
        <li><strong>Comprehensive</strong>: Contains ISO 3166-1 alpha-2 codes, full country names, dial codes, flags, continents, capitals, currencies, and languages.</li>
        <li><strong>Phone Validation</strong>: Automatic input masking and E.164 formatting out-of-the-box.</li>
        <li><strong>Geography Searching</strong>: Easily filter countries by continent, language, or currency to build smart UI features.</li>
        <li><strong>Fully Typed</strong>: 100% written in TypeScript with rich autocomplete.</li>
      </ul>

      <h2>Quick Data Structure</h2>
      <p>Here is what a single <code>CountryData</code> object looks like:</p>
      <CodeBlock language="typescript" code={`{
  code: 'AF',
  name: 'Afghanistan',
  dial: '+93',
  flag: '🇦🇫',
  digits: 9,
  format: '## ### ####',
  continent: 'AS',
  capital: 'Kabul',
  currency: 'AFN',
  languages: ['ps', 'uz', 'tk']
}`} />
    </div>
  );
}
