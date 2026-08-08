# Chilean RUT validator and formatter

Validate a Chilean RUT, work out its check digit, and format it the way people expect to see it.

## Install and run

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd rut-validator-chile-js
npm test
```

## Usage

```js
import { validateRut } from "./src/index.js";

const result = validateRut("12.345.678-5");
console.log(result);
```

Result:

```json
{
  "valid": true,
  "reason": null,
  "formatted": "12.345.678-5",
  "body": 12345678
}
```

Or from the command line:

```bash
node bin/cli.js '12.345.678-5'
```

## API

- `rutCheckDigit(body)`
- `validateRut(value)`

## How it works

- Removes dots, dashes and spaces and upper-cases the result.
- Splits the body from the check digit and requires 1 to 8 digits in the body.
- Multiplies the body digits from the right by 2, 3, 4, 5, 6, 7 and repeats, then takes 11 minus the sum modulo 11. 11 becomes 0 and 10 becomes K.
- Returns the formatted RUT and the check digit it expected.

## Limits

- Checks the structure. A valid RUT may still belong to nobody.
- Company RUTs use the same rule, so a pass does not tell you whether it is a person or a business.

## Tests

There are no test dependencies. Run `node --test`; the cases are data in `test/cases.json`, so adding one is a few lines of JSON.

## Production use

For the identity step that comes after the number, see FaceOnLive's SDKs for ID document recognition, face recognition and liveness detection.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
