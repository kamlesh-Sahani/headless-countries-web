import LivePhoneDemo from '@/components/LivePhoneDemo';
import CodeBlock from '@/components/CodeBlock';

export default function PhoneDoc() {
  return (
    <div className="markdown">
      <h1>Phone Utilities</h1>
      <p className="subtitle">
        Building a global phone input is hard. <strong>headless-countries</strong> solves this by providing raw logic that you can attach to any UI framework.
      </p>

      <h2>Interactive Formatting & Validation</h2>
      <p>Try typing digits into the input below. Watch how the utility automatically formats the string based on the country's layout pattern, and validates it in real-time.</p>
      
      <LivePhoneDemo />

      <h2>formatPhone(value, format)</h2>
      <p>Takes a string of raw digits and formats it according to a country's standard layout. It replaces the <code>#</code> characters in the format template.</p>
      <CodeBlock language="typescript" code={`import { formatPhone, getCountryByCode } from 'headless-countries';

const uk = getCountryByCode('GB'); // format: "#### ######"

const formatted = formatPhone('07911123456', uk.format);
console.log(formatted); // "0791 1123456"`} />

      <h2>validatePhone(phone, country)</h2>
      <p>Validates if a given input has the exactly expected number of digits for that country.</p>
      <CodeBlock language="typescript" code={`import { validatePhone, getCountryByCode } from 'headless-countries';

const usa = getCountryByCode('US'); // digits: 10

console.log(validatePhone('123', usa)); // false
console.log(validatePhone('5551234567', usa)); // true`} />

      <h2>guessCountryByNumber(phone)</h2>
      <p>Automatically detects the country based on the international dial code present in a full phone number. Essential for when users copy-paste numbers into your inputs.</p>
      <CodeBlock language="typescript" code={`import { guessCountryByNumber } from 'headless-countries';

const detected = guessCountryByNumber('+919876543210');
console.log(detected.name); // "India"`} />

      <h2>formatAsE164(phone, country)</h2>
      <p>Cleans the input and returns a strict E.164 formatted string (e.g., <code>+1234567890</code>). This is the universally accepted format required by APIs like Twilio, Stripe, and most databases.</p>
      <CodeBlock language="typescript" code={`import { formatAsE164, getCountryByCode } from 'headless-countries';

const e164 = formatAsE164('(555) 123-4567', getCountryByCode('US'));
console.log(e164); // "+15551234567"`} />

      <h2>getMaskArray(format)</h2>
      <p>Generates an array mask compatible with popular libraries like <code>react-text-mask</code>. It converts <code>#</code> into <code>/\\d/</code> RegEx patterns and preserves spacing.</p>
      <CodeBlock language="typescript" code={`import { getMaskArray } from 'headless-countries';

const mask = getMaskArray('### ####');
console.log(mask); 
// [ /\\d/, /\\d/, /\\d/, ' ', /\\d/, /\\d/, /\\d/, /\\d/ ]`} />
    </div>
  );
}
