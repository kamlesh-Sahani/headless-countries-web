import LiveSearchDemo from '@/components/LiveSearchDemo';
import CodeBlock from '@/components/CodeBlock';

export default function CountriesDoc() {
  return (
    <div className="markdown">
      <h1>Country Data</h1>
      <p className="subtitle">
        The package exposes a massive <code>COUNTRIES</code> array containing 247 ISO 3166-1 alpha-2 countries and territories.
      </p>

      <h2>Interactive Search Demo</h2>
      <p>Try searching for "United" or "+44" below. This live demo uses the <code>searchCountries()</code> utility natively.</p>
      
      <LiveSearchDemo />

      <h2>Fetching all countries</h2>
      <p>You can directly import the raw array to map over it in your components, perfect for building native HTML <code>&lt;select&gt;</code> elements.</p>
      <CodeBlock language="tsx" code={`import { COUNTRIES } from 'headless-countries';

export function CountryDropdown() {
  return (
    <select>
      {COUNTRIES.map(country => (
        <option key={country.code} value={country.code}>
          {country.flag} {country.name}
        </option>
      ))}
    </select>
  );
}`} />

      <h2>getCountryByCode(code)</h2>
      <p>Retrieve a specific country's full data object by passing its 2-letter ISO code.</p>
      <CodeBlock language="typescript" code={`import { getCountryByCode } from 'headless-countries';

const india = getCountryByCode('IN');
console.log(india.name); // "India"
console.log(india.capital); // "New Delhi"`} />

      <h2>searchCountries(query)</h2>
      <p>A fast, built-in utility to fuzzy-search across the entire dataset. It matches against country names, ISO codes, and international dial codes.</p>
      <CodeBlock language="typescript" code={`import { searchCountries } from 'headless-countries';

// Searching by name
const results = searchCountries('united');
// Returns: United Arab Emirates, United Kingdom, United States...

// Searching by dial code
const dialResults = searchCountries('+44');
// Returns: United Kingdom, Isle of Man, Jersey, Guernsey`} />
    </div>
  );
}
