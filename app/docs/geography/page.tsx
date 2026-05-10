import CodeBlock from '@/components/CodeBlock';

export default function GeographyDoc() {
  return (
    <div className="markdown">
      <h1>Geography & Locale</h1>
      <p className="subtitle">
        Harness the power of the global dataset to build intelligent geographic filters, currency selectors, and language-aware user interfaces.
      </p>

      <h2>Geographical Filtering</h2>
      <p>Filter the main <code>COUNTRIES</code> array using specific geographic properties.</p>
      
      <h3>getCountriesByContinent(continent)</h3>
      <p>Retrieves all countries within a specific continent. Uses standard continent codes (<code>AS</code>, <code>EU</code>, <code>AF</code>, <code>NA</code>, <code>SA</code>, <code>OC</code>, <code>AN</code>).</p>
      <CodeBlock language="typescript" code={`import { getCountriesByContinent } from 'headless-countries';

const europeanCountries = getCountriesByContinent('EU');
console.log(europeanCountries.map(c => c.name));
// ['Albania', 'Andorra', 'Austria', 'Belgium', ...]`} />

      <h3>getCountriesByCurrency(currency)</h3>
      <p>Finds all countries that officially use a specified 3-letter currency code.</p>
      <CodeBlock language="typescript" code={`import { getCountriesByCurrency } from 'headless-countries';

const euroZone = getCountriesByCurrency('EUR');
console.log(euroZone.length); // 35`} />

      <h3>getCountriesByLanguage(language)</h3>
      <p>Finds all countries where a specific 2-letter language code is spoken natively or officially.</p>
      <CodeBlock language="typescript" code={`import { getCountriesByLanguage } from 'headless-countries';

const englishSpeaking = getCountriesByLanguage('en');
console.log(englishSpeaking.map(c => c.name));
// ['Australia', 'Bahamas', 'Barbados', 'Canada', ...]`} />

      <hr />

      <h2>Getting Unique Lists</h2>
      <p>These functions are incredibly useful for populating dropdown menus (like a Currency selector) without duplicating values.</p>

      <h3>getAllCurrencies()</h3>
      <p>Returns a flat, alphabetically sorted array of all unique currencies used globally.</p>
      <CodeBlock language="typescript" code={`import { getAllCurrencies } from 'headless-countries';

const currencies = getAllCurrencies();
// ['AED', 'AFN', 'ALL', 'AMD', 'ANG', 'AOA', 'ARS', ...]`} />

      <h3>getAllLanguages()</h3>
      <p>Returns a flat, alphabetically sorted array of all unique language codes spoken globally.</p>
      <CodeBlock language="typescript" code={`import { getAllLanguages } from 'headless-countries';

const languages = getAllLanguages();
// ['aa', 'ab', 'ae', 'af', 'ak', 'am', 'an', 'ar', ...]`} />

      <h3>getAllContinents()</h3>
      <p>Returns a flat array of all continents represented in the dataset.</p>
      <CodeBlock language="typescript" code={`import { getAllContinents } from 'headless-countries';

const continents = getAllContinents();
// ['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA']`} />
    </div>
  );
}
