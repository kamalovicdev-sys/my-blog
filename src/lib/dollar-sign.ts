import type { Code, Construct, State } from 'micromark-util-types';
import type { Processor } from 'unified';

const DOLLAR = 36;

function isDigit(code: Code) {
  return code !== null && code >= 48 && code <= 57;
}

// Manfiy kodlar: qator oxiri va tab
function isSpace(code: Code) {
  return code !== null && (code < 0 || code === 32);
}

// $x$ formulami yoki narxmi. Formulada $ belgilarining ichki tomonida bo'sh joy bo'lmaydi, tashqi tomonida esa raqam:
// "$4/$20", "$8, keyin $40" va "5$, 10$" narx hisoblanadi
const inlineMath: Construct = {
  partial: true,
  tokenize(effects, ok, nok) {
    const before = this.previous;
    let last: Code = null;
    return start;

    function start(code: Code): State | undefined {
      effects.enter('data');
      effects.consume(code);
      return open;
    }

    function open(code: Code): State | undefined {
      // $$…$$ faqat formula uchun ishlatiladi, uni remark-math o'zi tekshiradi
      if (code === DOLLAR) return close(code);
      return isDigit(before) || isSpace(code) ? nok(code) : inside(code);
    }

    function inside(code: Code): State | undefined {
      if (code === null || (code === DOLLAR && isSpace(last))) return nok(code);
      effects.consume(code);
      if (code === DOLLAR) return close;
      last = code;
      return inside;
    }

    function close(code: Code): State | undefined {
      if (isDigit(code)) return nok(code);
      effects.exit('data');
      return ok(code);
    }
  },
};

// Formula ochmaydigan $ oddiy matn bo'lib qoladi
const plainDollar: Construct = {
  name: 'plainDollar',
  tokenize(effects, ok, nok) {
    return effects.check(inlineMath, nok, (code) => {
      effects.enter('data');
      effects.consume(code);
      effects.exit('data');
      return ok;
    });
  },
};

// remarkMath'dan keyin ulanadi: keyin qo'shilgan qoida birinchi tekshiriladi
export function remarkPlainDollars(this: Processor) {
  (this.data().micromarkExtensions ??= []).push({ text: { [DOLLAR]: plainDollar } });
}
