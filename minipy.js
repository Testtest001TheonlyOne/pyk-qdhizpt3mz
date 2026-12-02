/* MiniPy – ein kleiner Python-Interpreter für Pyko.
   Kann die Teilmenge von Python, die in Lernfortschritt 2 und 3 vorkommt:
   print, input, Variablen, int/float/str/bool, Rechenoperatoren, Vergleiche, and/or/not,
   if/elif/else, for/range, while, def/return/global, Listen, f-Strings, random, math, tkinter (simuliert).
   Fehlermeldungen wie in echtem Python (Thonny) plus deutscher Tipp. */
(function (root) {
'use strict';

const KEYWORDS = new Set(['False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield']);

class PyError extends Error {
  constructor(type, message, line) { super(message); this.pyType = type; this.line = line; }
}
class NeedInput extends Error {}
class ExitSig {}
class BreakSig {}
class ContinueSig {}
class ReturnSig { constructor(v) { this.value = v; } }

/* ================= Werte ================= */
class Tuple { constructor(items) { this.items = items; } }
class Range {
  constructor(start, stop, step) { this.start = start; this.stop = stop; this.step = step; }
  get length() {
    const { start, stop, step } = this;
    if (step > 0n) return stop > start ? (stop - start + step - 1n) / step : 0n;
    return start > stop ? (start - stop - step - 1n) / -step : 0n;
  }
}
class PyFunction {
  constructor(name, params, body, localNames, globalNames) {
    this.name = name; this.params = params; this.body = body; this.localNames = localNames; this.globalNames = globalNames;
  }
}
class Builtin { constructor(name, fn) { this.name = name; this.fn = fn; } }
class Module { constructor(name, attrs) { this.name = name; this.attrs = attrs; } }
class PyType { constructor(name, fn) { this.name = name; this.fn = fn; } }
class Widget { constructor(kind, props) { this.kind = kind; this.props = props; this.grid = null; this.pack = null; this.value = ''; this.id = Widget.next++; } }
Widget.next = 1;

const isInt = v => typeof v === 'bigint';
const isFloat = v => typeof v === 'number';
const isBool = v => typeof v === 'boolean';
const isNum = v => isInt(v) || isFloat(v) || isBool(v);
const isStr = v => typeof v === 'string';
const isList = v => Array.isArray(v);
const toNumber = v => isBool(v) ? (v ? 1 : 0) : Number(v);
const toBig = v => isBool(v) ? (v ? 1n : 0n) : v;

function typeName(v) {
  if (v === null || v === undefined) return 'NoneType';
  if (isBool(v)) return 'bool';
  if (isInt(v)) return 'int';
  if (isFloat(v)) return 'float';
  if (isStr(v)) return 'str';
  if (isList(v)) return 'list';
  if (v instanceof Tuple) return 'tuple';
  if (v instanceof Range) return 'range';
  if (v instanceof PyFunction) return 'function';
  if (v instanceof Builtin) return 'builtin_function_or_method';
  if (v instanceof Module) return 'module';
  if (v instanceof PyType) return 'type';
  if (v instanceof Widget) return v.kind;
  return 'object';
}

function floatRepr(x) {
  if (Number.isNaN(x)) return 'nan';
  if (x === Infinity) return 'inf';
  if (x === -Infinity) return '-inf';
  if (x === 0) return Object.is(x, -0) ? '-0.0' : '0.0';
  const m = /^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(x.toExponential());
  const sign = m[1], digits = m[2] + (m[3] || ''), exp = parseInt(m[4], 10);
  if (exp < -4 || exp >= 16) {
    const mant = digits[0] + (digits.length > 1 ? '.' + digits.slice(1) : '');
    return sign + mant + 'e' + (exp < 0 ? '-' : '+') + String(Math.abs(exp)).padStart(2, '0');
  }
  let s;
  if (exp >= 0) s = digits.length <= exp + 1 ? digits + '0'.repeat(exp + 1 - digits.length) + '.0' : digits.slice(0, exp + 1) + '.' + digits.slice(exp + 1);
  else s = '0.' + '0'.repeat(-exp - 1) + digits;
  return sign + s;
}

function strRepr(s) {
  const q = s.includes("'") && !s.includes('"') ? '"' : "'";
  let r = '';
  for (const c of s) {
    if (c === '\\') r += '\\\\';
    else if (c === '\n') r += '\\n';
    else if (c === '\t') r += '\\t';
    else if (c === '\r') r += '\\r';
    else if (c === q) r += '\\' + q;
    else r += c;
  }
  return q + r + q;
}

function pyStr(v) { return isStr(v) ? v : pyRepr(v); }
function pyRepr(v) {
  if (v === null || v === undefined) return 'None';
  if (isBool(v)) return v ? 'True' : 'False';
  if (isInt(v)) return v.toString();
  if (isFloat(v)) return floatRepr(v);
  if (isStr(v)) return strRepr(v);
  if (isList(v)) return '[' + v.map(pyRepr).join(', ') + ']';
  if (v instanceof Tuple) return v.items.length === 1 ? '(' + pyRepr(v.items[0]) + ',)' : '(' + v.items.map(pyRepr).join(', ') + ')';
  if (v instanceof Range) return `range(${v.start}, ${v.stop}${v.step !== 1n ? ', ' + v.step : ''})`;
  if (v instanceof PyFunction) return `<function ${v.name} at 0x7f3a${(v.name.length * 4099).toString(16).padStart(6, '0')}>`;
  if (v instanceof Builtin) return `<built-in function ${v.name}>`;
  if (v instanceof Module) return `<module '${v.name}'>`;
  if (v instanceof PyType) return `<class '${v.name}'>`;
  if (v instanceof Widget) return `.!${v.kind.toLowerCase()}${v.id > 1 ? v.id : ''}`;
  return '<object>';
}

function truthy(v) {
  if (v === null || v === undefined) return false;
  if (isBool(v)) return v;
  if (isInt(v)) return v !== 0n;
  if (isFloat(v)) return v !== 0;
  if (isStr(v)) return v.length > 0;
  if (isList(v)) return v.length > 0;
  if (v instanceof Tuple) return v.items.length > 0;
  if (v instanceof Range) return v.length > 0n;
  return true;
}

function pyEq(a, b) {
  if (isNum(a) && isNum(b)) {
    if (!isFloat(a) && !isFloat(b)) return toBig(a) === toBig(b);
    return toNumber(a) === toNumber(b);
  }
  if (isList(a) && isList(b)) return a.length === b.length && a.every((x, i) => pyEq(x, b[i]));
  if (a instanceof Tuple && b instanceof Tuple) return a.items.length === b.items.length && a.items.every((x, i) => pyEq(x, b.items[i]));
  if (a === null || a === undefined) return b === null || b === undefined;
  return a === b;
}

function formatSpec(v, spec) {
  if (!spec) return pyStr(v);
  const m = /^(?:(.)?([<>^=]))?([+\- ])?(0)?(\d+)?(,)?(?:\.(\d+))?([bdeEfFgGnosxX%])?$/.exec(spec);
  if (!m) throw new PyError('ValueError', `Invalid format specifier '${spec}' for object of type '${typeName(v)}'`);
  let [, fill, align, sign, zero, width, comma, prec, type] = m;
  const numeric = isNum(v);
  let s;
  if (type === 'f' || type === 'F' || type === '%') {
    if (!numeric) throw new PyError('ValueError', `Unknown format code '${type}' for object of type '${typeName(v)}'`);
    let x = toNumber(v); if (type === '%') x *= 100;
    s = x.toFixed(prec === undefined ? 6 : +prec); if (type === '%') s += '%';
  } else if (type === 'e' || type === 'E') {
    s = toNumber(v).toExponential(prec === undefined ? 6 : +prec).replace(/e([+-])(\d)$/, 'e$10$2');
    if (type === 'E') s = s.toUpperCase();
  } else if (type === 'd') {
    if (!isInt(v) && !isBool(v)) throw new PyError('ValueError', `Unknown format code 'd' for object of type '${typeName(v)}'`);
    s = toBig(v).toString();
  } else if (type === 'g' || type === 'G' || (prec !== undefined && isFloat(v))) {
    s = floatRepr(Number(toNumber(v).toPrecision(prec === undefined ? 6 : Math.max(1, +prec))));
    if (s.endsWith('.0')) s = s.slice(0, -2);
  } else if (prec !== undefined && isStr(v)) {
    s = v.slice(0, +prec);
  } else s = pyStr(v);
  if (comma && numeric) { const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.'); }
  if (numeric && sign === '+' && !s.startsWith('-')) s = '+' + s;
  if (numeric && sign === ' ' && !s.startsWith('-')) s = ' ' + s;
  const w = width ? +width : 0;
  if (s.length < w) {
    if (zero && !align) { fill = '0'; align = '='; }
    fill = fill || ' ';
    align = align || (numeric ? '>' : '<');
    const pad = w - s.length;
    if (align === '<') s = s + fill.repeat(pad);
    else if (align === '>') s = fill.repeat(pad) + s;
    else if (align === '^') s = fill.repeat(Math.floor(pad / 2)) + s + fill.repeat(Math.ceil(pad / 2));
    else { const sg = /^[+\- ]/.test(s) ? s[0] : ''; s = sg + fill.repeat(pad) + s.slice(sg.length); }
  }
  return s;
}

function pyRound(x, nd) {
  if (nd === undefined || nd === null) {
    if (isInt(x) || isBool(x)) return toBig(x);
    if (!isFinite(x)) throw new PyError(Number.isNaN(x) ? 'ValueError' : 'OverflowError', Number.isNaN(x) ? 'cannot convert float NaN to integer' : 'cannot convert float infinity to integer');
    let r = Math.round(x);
    if (Math.abs(x % 1) === 0.5) r = 2 * Math.round(x / 2);
    return BigInt(r);
  }
  const n = Number(toBig(nd));
  if (isInt(x) || isBool(x)) {
    if (n >= 0) return toBig(x);
    const f = 10n ** BigInt(-n); const v = toBig(x);
    const q = Number(v) / Number(f); let r = Math.round(q); if (Math.abs(q % 1) === 0.5) r = 2 * Math.round(q / 2);
    return BigInt(r) * f;
  }
  if (!isFinite(x)) return x;
  const f = Math.pow(10, n), t = x * f;
  if (Number.isInteger(t * 2) && !Number.isInteger(t)) {
    const fl = Math.floor(t);
    return (fl % 2 === 0 ? fl : fl + 1) / f;
  }
  if (n >= 0 && n <= 100) return Number(x.toFixed(n));
  return Math.round(t) / f;
}

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/* ================= Tokenizer ================= */
const NAME_START = /[\p{L}_]/u, NAME_CHAR = /[\p{L}\p{N}_]/u;

function tokenize(src) {
  src = src.replace(/\r\n?/g, '\n');
  if (!src.endsWith('\n')) src += '\n';
  const toks = [];
  const brackets = [];
  const indents = [0];
  let i = 0, line = 1, atLineStart = true;
  const push = (type, value, ln) => toks.push({ type, value, line: ln === undefined ? line : ln });

  function readString(prefix) {
    const q = src[i];
    const triple = src.substr(i, 3) === q + q + q;
    const startLine = line;
    i += triple ? 3 : 1;
    let s = '';
    const raw = prefix.includes('r');
    for (;;) {
      if (i >= src.length) throw new PyError('SyntaxError', triple ? 'unterminated triple-quoted string literal (detected at line ' + line + ')' : 'unterminated string literal (detected at line ' + startLine + ')', startLine);
      const c = src[i];
      if (!triple && c === '\n') throw new PyError('SyntaxError', 'unterminated string literal (detected at line ' + startLine + ')', startLine);
      if (triple ? src.substr(i, 3) === q + q + q : c === q) { i += triple ? 3 : 1; break; }
      if (c === '\\' && !raw) {
        const n = src[i + 1];
        const map = { n: '\n', t: '\t', '\\': '\\', "'": "'", '"': '"', r: '\r', '0': '\0', '\n': '' };
        if (n in map) { s += map[n]; i += 2; if (n === '\n') line++; continue; }
        s += c; i++; continue;
      }
      if (c === '\n') line++;
      s += c; i++;
    }
    push(prefix.includes('f') ? 'FSTRING' : 'STRING', s, startLine);
  }

  while (i < src.length) {
    if (atLineStart) {
      let col = 0, j = i;
      while (j < src.length && (src[j] === ' ' || src[j] === '\t')) { col += src[j] === '\t' ? 4 - (col % 4) : 1; j++; }
      if (j >= src.length) { i = j; break; }
      if (src[j] === '\n' || src[j] === '#') {
        while (j < src.length && src[j] !== '\n') j++;
        i = j + 1; line++; continue;
      }
      i = j; atLineStart = false;
      const top = indents[indents.length - 1];
      if (col > top) { indents.push(col); push('INDENT', col); }
      else if (col < top) {
        while (col < indents[indents.length - 1]) { indents.pop(); push('DEDENT', col); }
        if (col !== indents[indents.length - 1]) throw new PyError('IndentationError', 'unindent does not match any outer indentation level', line);
      }
      continue;
    }
    const ch = src[i];
    if (ch === '\n') {
      if (!brackets.length) { push('NEWLINE'); atLineStart = true; }
      i++; line++; continue;
    }
    if (ch === ' ' || ch === '\t' || ch === '\f') { i++; continue; }
    if (ch === '#') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (ch === '\\' && src[i + 1] === '\n') { i += 2; line++; continue; }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      const m = /^(?:\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?\d+)?|\.\d[\d_]*(?:[eE][+-]?\d+)?)/.exec(src.slice(i, i + 80));
      let t = m[0]; i += t.length; t = t.replace(/_/g, '');
      if (NAME_START.test(src[i] || '')) throw new PyError('SyntaxError', 'invalid decimal literal', line);
      if (/^0\d/.test(t) && !/[.eE]/.test(t) && /[1-9]/.test(t)) throw new PyError('SyntaxError', 'leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers', line);
      push('NUMBER', /[.eE]/.test(t) ? parseFloat(t) : BigInt(t));
      continue;
    }
    if (NAME_START.test(ch)) {
      let j = i;
      while (j < src.length && NAME_CHAR.test(src[j])) j++;
      const word = src.slice(i, j);
      if ((src[j] === '"' || src[j] === "'") && /^(f|r|b|rf|fr|br|rb)$/i.test(word)) { i = j; readString(word.toLowerCase()); continue; }
      push('NAME', word); i = j; continue;
    }
    if (ch === '"' || ch === "'") { readString(''); continue; }
    const three = src.substr(i, 3), two = src.substr(i, 2);
    if (three === '**=' || three === '//=' || three === '...') { push('OP', three); i += 3; continue; }
    if (['**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '->', ':=', '<>'].includes(two)) {
      if (two === '<>') throw new PyError('SyntaxError', 'invalid syntax', line);
      push('OP', two); i += 2; continue;
    }
    if ('+-*/%()[]{},:.=<>;@~^&|'.includes(ch)) {
      if ('([{'.includes(ch)) brackets.push({ ch, line });
      if (')]}'.includes(ch)) {
        const open = brackets.pop();
        const want = { ')': '(', ']': '[', '}': '{' }[ch];
        if (!open) throw new PyError('SyntaxError', `unmatched '${ch}'`, line);
        if (open.ch !== want) throw new PyError('SyntaxError', `closing parenthesis '${ch}' does not match opening parenthesis '${open.ch}'` + (open.line !== line ? ` on line ${open.line}` : ''), line);
      }
      push('OP', ch); i++; continue;
    }
    if ('„“”‚‘’«»'.includes(ch)) throw new PyError('SyntaxError', `invalid character '${ch}' (U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')})`, line);
    if (ch === '!' ) throw new PyError('SyntaxError', 'invalid syntax', line);
    throw new PyError('SyntaxError', `invalid character '${ch}' (U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')})`, line);
  }
  if (brackets.length) { const b = brackets[brackets.length - 1]; throw new PyError('SyntaxError', `'${b.ch}' was never closed`, b.line); }
  if (!atLineStart) push('NEWLINE');
  while (indents.length > 1) { indents.pop(); push('DEDENT'); }
  push('EOF');
  return toks;
}

/* ================= Parser ================= */
const BLOCK_NAMES = { if: "'if' statement", elif: "'elif' statement", else: "'else' statement", while: "'while' statement", for: "'for' statement", def: 'function definition' };
const AUG_OPS = ['+=', '-=', '*=', '/=', '//=', '%=', '**='];

class Parser {
  constructor(tokens) { this.t = tokens; this.p = 0; }
  peek(o = 0) { return this.t[Math.min(this.p + o, this.t.length - 1)]; }
  next() { return this.t[this.p++]; }
  at(type, value) { const k = this.peek(); return k.type === type && (value === undefined || k.value === value); }
  isOp(v) { return this.at('OP', v); }
  isName(v) { return this.at('NAME', v); }
  err(msg, tok, type = 'SyntaxError') { throw new PyError(type, msg, (tok || this.peek()).line); }
  expectOp(v, msg) { if (!this.isOp(v)) this.err(msg || 'invalid syntax'); return this.next(); }

  parseProgram() {
    const body = [];
    while (!this.at('EOF')) {
      if (this.at('NEWLINE')) { this.next(); continue; }
      if (this.at('INDENT')) this.err('unexpected indent', null, 'IndentationError');
      if (this.at('DEDENT')) { this.next(); continue; }
      body.push(...this.parseStatement());
    }
    return body;
  }

  parseStatement() {
    const t = this.peek();
    if (t.type === 'NAME') {
      switch (t.value) {
        case 'if': return [this.parseIf()];
        case 'while': return [this.parseWhile()];
        case 'for': return [this.parseFor()];
        case 'def': return [this.parseDef()];
        case 'elif': case 'else': this.err('invalid syntax');
      }
    }
    return this.parseSimpleLine();
  }

  parseSimpleLine() {
    const stmts = [this.parseSimple()];
    while (this.isOp(';')) {
      this.next();
      if (this.at('NEWLINE') || this.at('EOF')) break;
      stmts.push(this.parseSimple());
    }
    if (this.at('NEWLINE')) this.next();
    else if (!this.at('EOF') && !this.at('DEDENT')) {
      const k = this.peek();
      if (k.type === 'OP' && k.value === '=') this.err('invalid syntax. Maybe you meant \'==\' or \':=\' instead of \'=\'?');
      this.err('invalid syntax');
    }
    return stmts;
  }

  parseSimple() {
    const t = this.peek(), line = t.line;
    if (t.type === 'NAME') {
      switch (t.value) {
        case 'pass': this.next(); return { type: 'Pass', line };
        case 'break': this.next(); return { type: 'Break', line };
        case 'continue': this.next(); return { type: 'Continue', line };
        case 'return': {
          this.next();
          const value = (this.at('NEWLINE') || this.at('EOF') || this.isOp(';') || this.at('DEDENT')) ? null : this.parseExprList();
          return { type: 'Return', value, line };
        }
        case 'global': case 'nonlocal': {
          this.next(); const names = [];
          do { if (!this.at('NAME')) this.err('invalid syntax'); names.push(this.next().value); } while (this.isOp(',') && this.next());
          return { type: 'Global', names, line };
        }
        case 'import': {
          this.next(); const mods = [];
          do {
            let name = this.parseDotted(); let alias = name;
            if (this.isName('as')) { this.next(); alias = this.next().value; }
            mods.push({ name, alias });
          } while (this.isOp(',') && this.next());
          return { type: 'Import', mods, line };
        }
        case 'from': {
          this.next(); const mod = this.parseDotted();
          if (!this.isName('import')) this.err('invalid syntax');
          this.next();
          if (this.isOp('*')) { this.next(); return { type: 'FromImport', mod, names: '*', line }; }
          const paren = this.isOp('(') && this.next();
          const names = [];
          do {
            if (paren && this.isOp(')')) break;
            if (!this.at('NAME')) this.err('invalid syntax');
            const name = this.next().value; let alias = name;
            if (this.isName('as')) { this.next(); alias = this.next().value; }
            names.push({ name, alias });
          } while (this.isOp(',') && this.next());
          if (paren) this.expectOp(')');
          return { type: 'FromImport', mod, names, line };
        }
      }
      if (t.value === 'print' && ['STRING', 'NUMBER', 'NAME', 'FSTRING'].includes(this.peek(1).type) && !(this.peek(1).type === 'NAME' && KEYWORDS.has(this.peek(1).value))) {
        this.err("Missing parentheses in call to 'print'. Did you mean print(...)?");
      }
    }
    const first = this.parseExprList();
    if (this.isOp('=')) {
      const exprs = [first];
      while (this.isOp('=')) { this.next(); exprs.push(this.parseExprList()); }
      const value = exprs.pop();
      exprs.forEach(e => this.checkTarget(e));
      return { type: 'Assign', targets: exprs, value, line };
    }
    if (this.at('OP') && AUG_OPS.includes(this.peek().value)) {
      const op = this.next().value.slice(0, -1);
      if (!['Name', 'Attr', 'Subscript'].includes(first.type)) this.err(`'${this.describe(first)}' is an illegal expression for augmented assignment`, { line });
      return { type: 'AugAssign', target: first, op, value: this.parseExprList(), line };
    }
    return { type: 'Expr', value: first, line };
  }

  parseDotted() {
    if (!this.at('NAME')) this.err('invalid syntax');
    let n = this.next().value;
    while (this.isOp('.')) { this.next(); n += '.' + this.next().value; }
    return n;
  }

  describe(e) {
    return { Call: 'function call', Num: 'literal', Str: 'literal', Const: e.value === null ? 'None' : String(e.value ? 'True' : 'False'), BinOp: 'expression', Compare: 'comparison', BoolOp: 'expression', UnaryOp: 'expression', FStr: 'f-string expression' }[e.type] || 'expression';
  }

  checkTarget(e) {
    if (e.type === 'Name' || e.type === 'Attr' || e.type === 'Subscript') return;
    if (e.type === 'Tuple' || e.type === 'List') { e.elts.forEach(x => this.checkTarget(x)); return; }
    const what = this.describe(e);
    if (e.type === 'Const') this.err(`cannot assign to ${what}`, e);
    this.err(`cannot assign to ${what} here. Maybe you meant '==' instead of '='?`, e);
  }

  parseBlock(kind, line) {
    if (!this.isOp(':')) {
      if (this.isOp('=')) this.err("invalid syntax. Maybe you meant '==' or ':=' instead of '='?");
      this.err("expected ':'");
    }
    this.next();
    if (this.at('NEWLINE')) {
      this.next();
      if (!this.at('INDENT')) this.err(`expected an indented block after ${BLOCK_NAMES[kind]} on line ${line}`, null, 'IndentationError');
      this.next();
      const body = [];
      while (!this.at('DEDENT') && !this.at('EOF')) {
        if (this.at('NEWLINE')) { this.next(); continue; }
        if (this.at('INDENT')) this.err('unexpected indent', null, 'IndentationError');
        body.push(...this.parseStatement());
      }
      if (this.at('DEDENT')) this.next();
      return body;
    }
    if (this.at('EOF')) this.err(`expected an indented block after ${BLOCK_NAMES[kind]} on line ${line}`, null, 'IndentationError');
    return this.parseSimpleLine();
  }

  parseIf() {
    const line = this.next().line;
    const test = this.parseExpr();
    const body = this.parseBlock('if', line);
    let orelse = [];
    if (this.isName('elif')) orelse = [this.parseIf()];
    else if (this.isName('else')) { const l = this.next().line; orelse = this.parseBlock('else', l); }
    return { type: 'If', test, body, orelse, line };
  }
  parseWhile() {
    const line = this.next().line;
    const test = this.parseExpr();
    const body = this.parseBlock('while', line);
    let orelse = [];
    if (this.isName('else')) { const l = this.next().line; orelse = this.parseBlock('else', l); }
    return { type: 'While', test, body, orelse, line };
  }
  parseFor() {
    const line = this.next().line;
    const elts = [this.parsePostfix()];
    while (this.isOp(',')) { this.next(); elts.push(this.parsePostfix()); }
    const target = elts.length === 1 ? elts[0] : { type: 'Tuple', elts, line };
    this.checkTarget(target);
    if (!this.isName('in')) this.err('invalid syntax');
    this.next();
    const iter = this.parseExprList();
    const body = this.parseBlock('for', line);
    let orelse = [];
    if (this.isName('else')) { const l = this.next().line; orelse = this.parseBlock('else', l); }
    return { type: 'For', target, iter, body, orelse, line };
  }
  parseDef() {
    const line = this.next().line;
    if (!this.at('NAME') || KEYWORDS.has(this.peek().value)) this.err('invalid syntax');
    const name = this.next().value;
    if (!this.isOp('(')) this.err("expected '('");
    this.next();
    const params = [];
    while (!this.isOp(')')) {
      if (!this.at('NAME') || KEYWORDS.has(this.peek().value)) this.err('invalid syntax');
      const p = { name: this.next().value, def: null };
      if (this.isOp('=')) { this.next(); p.def = this.parseExpr(); }
      else if (params.some(q => q.def)) this.err('non-default argument follows default argument');
      if (params.some(q => q.name === p.name)) this.err(`duplicate argument '${p.name}' in function definition`);
      params.push(p);
      if (this.isOp(',')) this.next(); else if (!this.isOp(')')) this.err('invalid syntax');
    }
    this.next();
    if (this.isOp('->')) { this.next(); this.parseExpr(); }
    const body = this.parseBlock('def', line);
    return { type: 'FuncDef', name, params, body, line };
  }

  /* ---------- Ausdrücke ---------- */
  endsList() {
    const k = this.peek();
    return k.type === 'NEWLINE' || k.type === 'EOF' || k.type === 'DEDENT' || (k.type === 'OP' && ['=', ')', ']', '}', ':', ';'].concat(AUG_OPS).includes(k.value));
  }
  parseExprList() {
    const line = this.peek().line;
    const first = this.parseExpr();
    if (!this.isOp(',')) return first;
    const elts = [first];
    while (this.isOp(',')) { this.next(); if (this.endsList()) break; elts.push(this.parseExpr()); }
    return { type: 'Tuple', elts, line };
  }
  parseExpr() {
    const e = this.parseOr();
    if (this.isName('if')) {
      const line = this.next().line;
      const test = this.parseOr();
      if (!this.isName('else')) this.err("expected 'else' after 'if' expression");
      this.next();
      return { type: 'IfExp', test, body: e, orelse: this.parseExpr(), line };
    }
    return e;
  }
  parseOr() {
    let e = this.parseAnd();
    while (this.isName('or')) { const line = this.next().line; e = { type: 'BoolOp', op: 'or', left: e, right: this.parseAnd(), line }; }
    return e;
  }
  parseAnd() {
    let e = this.parseNot();
    while (this.isName('and')) { const line = this.next().line; e = { type: 'BoolOp', op: 'and', left: e, right: this.parseNot(), line }; }
    return e;
  }
  parseNot() {
    if (this.isName('not')) { const line = this.next().line; return { type: 'UnaryOp', op: 'not', operand: this.parseNot(), line }; }
    return this.parseComparison();
  }
  compOp() {
    const k = this.peek();
    if (k.type === 'OP' && ['<', '>', '==', '!=', '<=', '>='].includes(k.value)) { this.next(); return k.value; }
    if (k.type === 'NAME' && k.value === 'in') { this.next(); return 'in'; }
    if (k.type === 'NAME' && k.value === 'not' && this.peek(1).type === 'NAME' && this.peek(1).value === 'in') { this.next(); this.next(); return 'not in'; }
    if (k.type === 'NAME' && k.value === 'is') { this.next(); if (this.isName('not')) { this.next(); return 'is not'; } return 'is'; }
    return null;
  }
  parseComparison() {
    const line = this.peek().line;
    const left = this.parseArith();
    const ops = [], comps = [];
    let op;
    while ((op = this.compOp())) { ops.push(op); comps.push(this.parseArith()); }
    return ops.length ? { type: 'Compare', left, ops, comps, line } : left;
  }
  parseArith() {
    let e = this.parseTerm();
    while (this.isOp('+') || this.isOp('-')) { const t = this.next(); e = { type: 'BinOp', op: t.value, left: e, right: this.parseTerm(), line: t.line }; }
    return e;
  }
  parseTerm() {
    let e = this.parseFactor();
    while (this.isOp('*') || this.isOp('/') || this.isOp('//') || this.isOp('%')) { const t = this.next(); e = { type: 'BinOp', op: t.value, left: e, right: this.parseFactor(), line: t.line }; }
    return e;
  }
  parseFactor() {
    if (this.isOp('-') || this.isOp('+')) { const t = this.next(); return { type: 'UnaryOp', op: t.value, operand: this.parseFactor(), line: t.line }; }
    return this.parsePower();
  }
  parsePower() {
    const e = this.parsePostfix();
    if (this.isOp('**')) { const t = this.next(); return { type: 'BinOp', op: '**', left: e, right: this.parseFactor(), line: t.line }; }
    return e;
  }
  parsePostfix() {
    let e = this.parseAtom();
    for (;;) {
      if (this.isOp('(')) {
        const open = this.next();
        const args = [], kwargs = [];
        while (!this.isOp(')')) {
          if (this.at('EOF')) this.err("'(' was never closed", open);
          if (this.at('NAME') && this.peek(1).type === 'OP' && this.peek(1).value === '=') {
            const name = this.next().value; this.next();
            kwargs.push({ name, value: this.parseExpr() });
          } else {
            if (kwargs.length) this.err('positional argument follows keyword argument');
            args.push(this.parseExpr());
          }
          if (this.isOp(',')) this.next();
          else if (!this.isOp(')')) {
            const k = this.peek();
            if (k.type === 'OP' && k.value === '=') this.err('expression cannot contain assignment, perhaps you meant "=="?');
            if (k.type === 'EOF') this.err("'(' was never closed", open);
            this.err('invalid syntax. Perhaps you forgot a comma?');
          }
        }
        this.next();
        e = { type: 'Call', func: e, args, kwargs, line: open.line };
      } else if (this.isOp('.')) {
        const t = this.next();
        if (!this.at('NAME')) this.err('invalid syntax');
        e = { type: 'Attr', obj: e, name: this.next().value, line: t.line };
      } else if (this.isOp('[')) {
        const t = this.next();
        let index;
        if (this.isOp(':') || true) {
          let lo = null, hi = null, st = null, slice = false;
          if (!this.isOp(':')) lo = this.parseExpr();
          if (this.isOp(':')) {
            slice = true; this.next();
            if (!this.isOp(']') && !this.isOp(':')) hi = this.parseExpr();
            if (this.isOp(':')) { this.next(); if (!this.isOp(']')) st = this.parseExpr(); }
          }
          index = slice ? { type: 'Slice', lo, hi, st } : lo;
        }
        this.expectOp(']', "'[' was never closed");
        e = { type: 'Subscript', obj: e, index, line: t.line };
      } else return e;
    }
  }
  parseAtom() {
    const t = this.peek();
    const line = t.line;
    if (t.type === 'NUMBER') { this.next(); return { type: 'Num', value: t.value, line }; }
    if (t.type === 'STRING' || t.type === 'FSTRING') {
      const parts = [];
      while (this.at('STRING') || this.at('FSTRING')) {
        const s = this.next();
        if (s.type === 'STRING') parts.push(s.value);
        else parts.push(...parseFString(s.value, s.line));
      }
      if (parts.every(p => typeof p === 'string')) return { type: 'Str', value: parts.join(''), line };
      return { type: 'FStr', parts, line };
    }
    if (t.type === 'NAME') {
      if (t.value === 'True' || t.value === 'False' || t.value === 'None') { this.next(); return { type: 'Const', value: t.value === 'None' ? null : t.value === 'True', line }; }
      if (KEYWORDS.has(t.value)) this.err('invalid syntax');
      this.next();
      return { type: 'Name', id: t.value, line };
    }
    if (t.type === 'OP' && t.value === '(') {
      this.next();
      if (this.isOp(')')) { this.next(); return { type: 'Tuple', elts: [], line }; }
      const first = this.parseExpr();
      if (this.isOp(',')) {
        const elts = [first];
        while (this.isOp(',')) { this.next(); if (this.isOp(')')) break; elts.push(this.parseExpr()); }
        this.expectOp(')', "'(' was never closed");
        return { type: 'Tuple', elts, line };
      }
      if (!this.isOp(')')) {
        if (this.isOp('=')) this.err("invalid syntax. Maybe you meant '==' or ':=' instead of '='?");
        this.err(this.at('EOF') ? "'(' was never closed" : 'invalid syntax. Perhaps you forgot a comma?');
      }
      this.next();
      return { type: 'Paren', expr: first, line };
    }
    if (t.type === 'OP' && t.value === '[') {
      this.next();
      const elts = [];
      if (!this.isOp(']')) {
        const first = this.parseExpr();
        if (this.isName('for')) {
          this.next();
          const tl = [this.parsePostfix()];
          while (this.isOp(',')) { this.next(); tl.push(this.parsePostfix()); }
          const target = tl.length === 1 ? tl[0] : { type: 'Tuple', elts: tl, line };
          if (!this.isName('in')) this.err('invalid syntax');
          this.next();
          const iter = this.parseOr();
          let cond = null;
          if (this.isName('if')) { this.next(); cond = this.parseOr(); }
          this.expectOp(']', "'[' was never closed");
          return { type: 'ListComp', elt: first, target, iter, cond, line };
        }
        elts.push(first);
        while (this.isOp(',')) { this.next(); if (this.isOp(']')) break; elts.push(this.parseExpr()); }
      }
      if (!this.isOp(']')) this.err(this.at('EOF') ? "'[' was never closed" : 'invalid syntax. Perhaps you forgot a comma?');
      this.next();
      return { type: 'List', elts, line };
    }
    if (t.type === 'INDENT') this.err('unexpected indent', null, 'IndentationError');
    if (t.type === 'NEWLINE' || t.type === 'EOF') this.err('invalid syntax');
    this.err('invalid syntax');
  }
}

function parseFString(s, line) {
  const parts = [];
  let lit = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '{' && s[i + 1] === '{') { lit += '{'; i += 2; continue; }
    if (c === '}' && s[i + 1] === '}') { lit += '}'; i += 2; continue; }
    if (c === '}') throw new PyError('SyntaxError', "f-string: single '}' is not allowed", line);
    if (c === '{') {
      if (lit) { parts.push(lit); lit = ''; }
      let depth = 0, j = i + 1, quote = null, colon = -1, bang = -1;
      for (; j < s.length; j++) {
        const d = s[j];
        if (quote) { if (d === quote) quote = null; continue; }
        if (d === '"' || d === "'") { quote = d; continue; }
        if ('([{'.includes(d)) depth++;
        else if (')]'.includes(d) || (d === '}' && depth > 0)) depth--;
        else if (d === '}' && depth === 0) break;
        else if (d === ':' && depth === 0 && colon < 0) colon = j;
        else if (d === '!' && depth === 0 && colon < 0 && s[j + 1] !== '=') bang = j;
      }
      if (j >= s.length) throw new PyError('SyntaxError', "f-string: expecting '}'", line);
      const exprEnd = bang >= 0 ? bang : colon >= 0 ? colon : j;
      const exprSrc = s.slice(i + 1, exprEnd);
      if (!exprSrc.trim()) throw new PyError('SyntaxError', 'f-string: valid expression required before \'}\'', line);
      const conv = bang >= 0 ? s.slice(bang + 1, colon >= 0 ? colon : j) : null;
      const spec = colon >= 0 ? s.slice(colon + 1, j) : '';
      let expr;
      try {
        const p = new Parser(tokenize('(' + exprSrc + ')'));
        expr = p.parseExpr();
      } catch (e) { if (e instanceof PyError) { e.line = line; e.message = 'f-string: ' + e.message; } throw e; }
      parts.push({ expr, conv, spec });
      i = j + 1;
      continue;
    }
    lit += c; i++;
  }
  if (lit) parts.push(lit);
  return parts;
}

function parse(code) { return new Parser(tokenize(code)).parseProgram(); }

/* Welche Namen weist eine Funktion zu? (für lokale Variablen / UnboundLocalError) */
function scanAssigned(body, locals, globals) {
  const addTarget = t => {
    if (t.type === 'Name') locals.add(t.id);
    else if (t.type === 'Tuple' || t.type === 'List') t.elts.forEach(addTarget);
  };
  for (const s of body) {
    switch (s.type) {
      case 'Assign': s.targets.forEach(addTarget); break;
      case 'AugAssign': addTarget(s.target); break;
      case 'For': addTarget(s.target); scanAssigned(s.body, locals, globals); scanAssigned(s.orelse, locals, globals); break;
      case 'If': case 'While': scanAssigned(s.body, locals, globals); scanAssigned(s.orelse, locals, globals); break;
      case 'FuncDef': locals.add(s.name); break;
      case 'Global': s.names.forEach(n => globals.add(n)); break;
      case 'Import': s.mods.forEach(m => locals.add(m.alias.split('.')[0])); break;
      case 'FromImport': if (s.names !== '*') s.names.forEach(n => locals.add(n.alias)); break;
    }
  }
}

/* ================= Interpreter ================= */
function argErr(name, msg) { return new PyError('TypeError', `${name}() ${msg}`); }

class Interp {
  constructor(opts) {
    this.opts = opts;
    this.inputs = (opts.inputs || []).map(String);
    this.inputPos = 0;
    this.segments = [];
    this.outLen = 0;
    this.steps = 0;
    this.maxSteps = opts.maxSteps || 200000;
    this.depth = 0;
    this.rand = mulberry32(opts.seed === undefined ? 12345 : opts.seed);
    this.globals = new Map();
    this.globalScope = { vars: this.globals, isGlobal: true };
    this.gui = null;
    this.curLine = 0;
    this.builtins = this.makeBuiltins();
  }

  out(kind, text) {
    if (!text) return;
    const last = this.segments[this.segments.length - 1];
    if (last && last.kind === kind && kind === 'out') last.text += text;
    else this.segments.push({ kind, text });
    this.outLen += text.length;
    if (this.outLen > 100000) throw new PyError('Ausgabelimit', 'Das Programm hat zu viel ausgegeben und wurde angehalten.', this.curLine);
  }
  step(line) {
    if (++this.steps > this.maxSteps) throw new PyError('Endlosschleife', `Das Programm wurde nach ${this.maxSteps.toLocaleString('de-DE')} Schritten angehalten.`, line);
  }

  /* ---------- Namen ---------- */
  lookup(name, scope, line) {
    if (!scope.isGlobal) {
      if (scope.vars.has(name)) return scope.vars.get(name);
      if (scope.fn.localNames.has(name) && !scope.fn.globalNames.has(name)) throw new PyError('UnboundLocalError', `cannot access local variable '${name}' where it is not associated with a value`, line);
    }
    if (this.globals.has(name)) return this.globals.get(name);
    if (this.builtins.has(name)) return this.builtins.get(name);
    throw new PyError('NameError', `name '${name}' is not defined`, line);
  }
  setVar(name, value, scope) {
    if (!scope.isGlobal && !scope.fn.globalNames.has(name)) scope.vars.set(name, value);
    else this.globals.set(name, value);
  }

  /* ---------- Anweisungen ---------- */
  execBlock(stmts, scope) {
    for (const s of stmts) this.exec(s, scope);
  }
  exec(s, scope) {
    this.curLine = s.line;
    this.step(s.line);
    switch (s.type) {
      case 'Expr': this.eval(s.value, scope); return;
      case 'Assign': {
        const v = this.eval(s.value, scope);
        for (const t of s.targets) this.assign(t, v, scope);
        return;
      }
      case 'AugAssign': {
        const cur = this.eval(s.target, scope);
        const rhs = this.eval(s.value, scope);
        let v;
        if (s.op === '+' && isList(cur)) { cur.push(...this.toArray(rhs, s.line)); v = cur; }
        else v = this.binop(s.op, cur, rhs, s.line);
        this.assign(s.target, v, scope);
        return;
      }
      case 'If':
        if (truthy(this.eval(s.test, scope))) this.execBlock(s.body, scope);
        else this.execBlock(s.orelse, scope);
        return;
      case 'While': {
        let broke = false;
        while (truthy(this.eval(s.test, scope))) {
          this.step(s.line);
          try { this.execBlock(s.body, scope); }
          catch (e) {
            if (e instanceof BreakSig) { broke = true; break; }
            if (e instanceof ContinueSig) continue;
            throw e;
          }
        }
        if (!broke) this.execBlock(s.orelse, scope);
        return;
      }
      case 'For': {
        const it = this.eval(s.iter, scope);
        let broke = false;
        this.iterate(it, s.line, v => {
          this.step(s.line);
          this.assign(s.target, v, scope);
          try { this.execBlock(s.body, scope); }
          catch (e) {
            if (e instanceof BreakSig) { broke = true; return false; }
            if (e instanceof ContinueSig) return true;
            throw e;
          }
          return true;
        });
        if (!broke) this.execBlock(s.orelse, scope);
        return;
      }
      case 'FuncDef': {
        const locals = new Set(s.params.map(p => p.name)), globals = new Set();
        scanAssigned(s.body, locals, globals);
        globals.forEach(g => locals.delete(g));
        const fn = new PyFunction(s.name, s.params.map(p => ({ name: p.name, def: p.def ? this.eval(p.def, scope) : undefined })), s.body, locals, globals);
        this.setVar(s.name, fn, scope);
        return;
      }
      case 'Return':
        if (scope.isGlobal) throw new PyError('SyntaxError', "'return' outside function", s.line);
        throw new ReturnSig(s.value ? this.eval(s.value, scope) : null);
      case 'Pass': return;
      case 'Break': throw new BreakSig();
      case 'Continue': throw new ContinueSig();
      case 'Global': return;
      case 'Import':
        for (const m of s.mods) {
          const mod = this.getModule(m.name, s.line);
          this.setVar(m.alias, mod, scope);
        }
        return;
      case 'FromImport': {
        const mod = this.getModule(s.mod, s.line);
        if (s.names === '*') { for (const k of Object.keys(mod.attrs)) if (!k.startsWith('_')) this.setVar(k, mod.attrs[k], scope); }
        else for (const n of s.names) {
          if (!(n.name in mod.attrs)) throw new PyError('ImportError', `cannot import name '${n.name}' from '${s.mod}'`, s.line);
          this.setVar(n.alias, mod.attrs[n.name], scope);
        }
        return;
      }
    }
    throw new PyError('SyntaxError', 'invalid syntax', s.line);
  }

  assign(t, v, scope) {
    switch (t.type) {
      case 'Name': this.setVar(t.id, v, scope); return;
      case 'Paren': this.assign(t.expr, v, scope); return;
      case 'Tuple': case 'List': {
        const items = this.toArray(v, t.line);
        if (items.length > t.elts.length) throw new PyError('ValueError', `too many values to unpack (expected ${t.elts.length})`, t.line);
        if (items.length < t.elts.length) throw new PyError('ValueError', `not enough values to unpack (expected ${t.elts.length}, got ${items.length})`, t.line);
        t.elts.forEach((e, i) => this.assign(e, items[i], scope));
        return;
      }
      case 'Subscript': {
        const obj = this.eval(t.obj, scope);
        const idx = this.eval(t.index, scope);
        if (!isList(obj)) throw new PyError('TypeError', `'${typeName(obj)}' object does not support item assignment`, t.line);
        obj[this.index(obj, idx, t.line, 'list assignment')] = v;
        return;
      }
      case 'Attr': {
        const obj = this.eval(t.obj, scope);
        if (obj instanceof Module) { obj.attrs[t.name] = v; return; }
        if (obj instanceof Widget) { obj.props[t.name] = v; return; }
        throw new PyError('AttributeError', `'${typeName(obj)}' object has no attribute '${t.name}'`, t.line);
      }
    }
    throw new PyError('SyntaxError', 'cannot assign to expression', t.line);
  }

  index(seq, idx, line, what) {
    if (!isInt(idx) && !isBool(idx)) throw new PyError('TypeError', `${isStr(seq) ? 'string' : typeName(seq)} indices must be integers${isStr(seq) ? '' : ' or slices, not ' + typeName(idx)}`, line);
    const n = isStr(seq) ? [...seq].length : seq.length;
    let i = Number(toBig(idx));
    if (i < 0) i += n;
    if (i < 0 || i >= n) throw new PyError('IndexError', `${what || (isStr(seq) ? 'string' : typeName(seq))} index out of range`, line);
    return i;
  }

  iterate(v, line, fn) {
    if (v instanceof Range) {
      const { start, stop, step } = v;
      for (let x = start; step > 0n ? x < stop : x > stop; x += step) if (fn(x) === false) return;
      return;
    }
    if (isList(v)) { for (let i = 0; i < v.length; i++) if (fn(v[i]) === false) return; return; }
    if (v instanceof Tuple) { for (const x of v.items) if (fn(x) === false) return; return; }
    if (isStr(v)) { for (const c of v) if (fn(c) === false) return; return; }
    throw new PyError('TypeError', `'${typeName(v)}' object is not iterable`, line);
  }
  toArray(v, line) {
    if (v instanceof Range && v.length > 1000000n) throw new PyError('MemoryError', 'Die Liste wäre zu groß.', line);
    const a = [];
    this.iterate(v, line, x => { a.push(x); });
    return a;
  }

  /* ---------- Ausdrücke ---------- */
  eval(n, scope) {
    switch (n.type) {
      case 'Num': return n.value;
      case 'Str': return n.value;
      case 'Const': return n.value;
      case 'Paren': return this.eval(n.expr, scope);
      case 'FStr': {
        let s = '';
        for (const p of n.parts) {
          if (typeof p === 'string') { s += p; continue; }
          let v = this.eval(p.expr, scope);
          if (p.conv === 'r') v = pyRepr(v);
          s += formatSpec(v, p.spec);
        }
        return s;
      }
      case 'Name': return this.lookup(n.id, scope, n.line);
      case 'BinOp': return this.binop(n.op, this.eval(n.left, scope), this.eval(n.right, scope), n.line);
      case 'UnaryOp': {
        const v = this.eval(n.operand, scope);
        if (n.op === 'not') return !truthy(v);
        if (isNum(v)) {
          if (isFloat(v)) return n.op === '-' ? -v : v;
          return n.op === '-' ? -toBig(v) : toBig(v);
        }
        throw new PyError('TypeError', `bad operand type for unary ${n.op}: '${typeName(v)}'`, n.line);
      }
      case 'BoolOp': {
        const l = this.eval(n.left, scope);
        if (n.op === 'and') return truthy(l) ? this.eval(n.right, scope) : l;
        return truthy(l) ? l : this.eval(n.right, scope);
      }
      case 'Compare': {
        let left = this.eval(n.left, scope);
        for (let i = 0; i < n.ops.length; i++) {
          const right = this.eval(n.comps[i], scope);
          if (!this.compare(n.ops[i], left, right, n.line)) return false;
          left = right;
        }
        return true;
      }
      case 'IfExp': return truthy(this.eval(n.test, scope)) ? this.eval(n.body, scope) : this.eval(n.orelse, scope);
      case 'Call': {
        const f = this.eval(n.func, scope);
        const args = n.args.map(a => this.eval(a, scope));
        const kwargs = {};
        for (const k of n.kwargs) kwargs[k.name] = this.eval(k.value, scope);
        return this.call(f, args, kwargs, n.line);
      }
      case 'Attr': return this.getAttr(this.eval(n.obj, scope), n.name, n.line);
      case 'Subscript': {
        const obj = this.eval(n.obj, scope);
        if (n.index.type === 'Slice') {
          const g = x => x ? this.eval(x, scope) : null;
          return this.slice(obj, g(n.index.lo), g(n.index.hi), g(n.index.st), n.line);
        }
        const idx = this.eval(n.index, scope);
        if (isStr(obj)) return [...obj][this.index(obj, idx, n.line)];
        if (isList(obj)) return obj[this.index(obj, idx, n.line)];
        if (obj instanceof Tuple) return obj.items[this.index(obj.items, idx, n.line, 'tuple')];
        if (obj instanceof Range) { const a = this.toArray(obj, n.line); return a[this.index(a, idx, n.line, 'range object')]; }
        throw new PyError('TypeError', `'${typeName(obj)}' object is not subscriptable`, n.line);
      }
      case 'List': return n.elts.map(e => this.eval(e, scope));
      case 'Tuple': return new Tuple(n.elts.map(e => this.eval(e, scope)));
      case 'ListComp': {
        const res = [];
        const inner = scope.isGlobal ? { vars: new Map(), isGlobal: false, fn: { localNames: new Set(), globalNames: new Set() } } : scope;
        this.iterate(this.eval(n.iter, scope), n.line, v => {
          this.step(n.line);
          this.assign(n.target, v, inner);
          const lookScope = inner;
          if (!n.cond || truthy(this.eval(n.cond, lookScope))) res.push(this.eval(n.elt, lookScope));
        });
        return res;
      }
    }
    throw new PyError('SyntaxError', 'invalid syntax', n.line);
  }

  slice(obj, lo, hi, st, line) {
    const seq = isStr(obj) ? [...obj] : isList(obj) ? obj : obj instanceof Tuple ? obj.items : null;
    if (!seq) throw new PyError('TypeError', `'${typeName(obj)}' object is not subscriptable`, line);
    const n = seq.length;
    const step = st === null ? 1 : Number(toBig(st));
    if (step === 0) throw new PyError('ValueError', 'slice step cannot be zero', line);
    const norm = (v, d) => { if (v === null) return d; let x = Number(toBig(v)); if (x < 0) x += n; return step > 0 ? Math.min(Math.max(x, 0), n) : Math.min(Math.max(x, -1), n - 1); };
    const a = norm(lo, step > 0 ? 0 : n - 1), b = norm(hi, step > 0 ? n : -1);
    const r = [];
    for (let i = a; step > 0 ? i < b : i > b; i += step) r.push(seq[i]);
    if (isStr(obj)) return r.join('');
    if (obj instanceof Tuple) return new Tuple(r);
    return r;
  }

  binop(op, a, b, line) {
    if (isNum(a) && isNum(b)) {
      if (!isFloat(a) && !isFloat(b)) {
        const x = toBig(a), y = toBig(b);
        switch (op) {
          case '+': return x + y;
          case '-': return x - y;
          case '*': return x * y;
          case '/': if (y === 0n) throw new PyError('ZeroDivisionError', 'division by zero', line); return Number(x) / Number(y);
          case '//': {
            if (y === 0n) throw new PyError('ZeroDivisionError', 'integer division or modulo by zero', line);
            let q = x / y; if (x % y !== 0n && ((x < 0n) !== (y < 0n))) q -= 1n; return q;
          }
          case '%': {
            if (y === 0n) throw new PyError('ZeroDivisionError', 'integer modulo by zero', line);
            let r = x % y; if (r !== 0n && ((r < 0n) !== (y < 0n))) r += y; return r;
          }
          case '**':
            if (y < 0n) { if (x === 0n) throw new PyError('ZeroDivisionError', '0.0 cannot be raised to a negative power', line); return Math.pow(Number(x), Number(y)); }
            if (y > 20000n) throw new PyError('OverflowError', 'Das Ergebnis wäre viel zu groß.', line);
            return x ** y;
        }
      }
      const x = toNumber(a), y = toNumber(b);
      switch (op) {
        case '+': return x + y;
        case '-': return x - y;
        case '*': return x * y;
        case '/': if (y === 0) throw new PyError('ZeroDivisionError', 'float division by zero', line); return x / y;
        case '//': if (y === 0) throw new PyError('ZeroDivisionError', 'float floor division by zero', line); return Math.floor(x / y);
        case '%': if (y === 0) throw new PyError('ZeroDivisionError', 'float modulo', line); return x - y * Math.floor(x / y);
        case '**':
          if (x === 0 && y < 0) throw new PyError('ZeroDivisionError', '0.0 cannot be raised to a negative power', line);
          { const r = Math.pow(x, y); if (!isFinite(r)) throw new PyError('OverflowError', "(34, 'Numerical result out of range')", line); return r; }
      }
    }
    if (op === '+' && isStr(a) && isStr(b)) return a + b;
    if (op === '+' && isList(a) && isList(b)) return a.concat(b);
    if (op === '+' && a instanceof Tuple && b instanceof Tuple) return new Tuple(a.items.concat(b.items));
    if (op === '*') {
      const rep = (s, n) => { const k = Number(toBig(n)); return k <= 0 ? (isStr(s) ? '' : []) : isStr(s) ? s.repeat(k) : [].concat(...Array(k).fill(s)); };
      if ((isStr(a) || isList(a)) && (isInt(b) || isBool(b))) return rep(a, b);
      if ((isStr(b) || isList(b)) && (isInt(a) || isBool(a))) return rep(b, a);
      if (isStr(a) || isStr(b)) throw new PyError('TypeError', `can't multiply sequence by non-int of type '${typeName(isStr(a) ? b : a)}'`, line);
    }
    if (op === '%' && isStr(a)) {
      const vals = b instanceof Tuple ? b.items.slice() : [b];
      return a.replace(/%(\.\d+)?([sdif%])/g, (m, p, t) => {
        if (t === '%') return '%';
        const v = vals.shift();
        if (t === 's') return pyStr(v);
        if (t === 'd' || t === 'i') return String(isFloat(v) ? Math.trunc(v) : toBig(v));
        return toNumber(v).toFixed(p ? +p.slice(1) : 6);
      });
    }
    if (op === '+' && isStr(a)) throw new PyError('TypeError', `can only concatenate str (not "${typeName(b)}") to str`, line);
    if (op === '+' && isList(a)) throw new PyError('TypeError', `can only concatenate list (not "${typeName(b)}") to list`, line);
    throw new PyError('TypeError', `unsupported operand type(s) for ${op}: '${typeName(a)}' and '${typeName(b)}'`, line);
  }

  compare(op, a, b, line) {
    switch (op) {
      case '==': return pyEq(a, b);
      case '!=': return !pyEq(a, b);
      case 'is': return (a === null && b === null) || a === b;
      case 'is not': return !((a === null && b === null) || a === b);
      case 'in': case 'not in': {
        let r;
        if (isStr(b)) { if (!isStr(a)) throw new PyError('TypeError', `'in <string>' requires string as left operand, not ${typeName(a)}`, line); r = b.includes(a); }
        else if (isList(b)) r = b.some(x => pyEq(x, a));
        else if (b instanceof Tuple) r = b.items.some(x => pyEq(x, a));
        else if (b instanceof Range) r = (isInt(a) || isBool(a)) && this.toArray(b, line).some(x => x === toBig(a));
        else throw new PyError('TypeError', `argument of type '${typeName(b)}' is not iterable`, line);
        return op === 'in' ? r : !r;
      }
    }
    let x, y;
    if (isNum(a) && isNum(b)) {
      if (!isFloat(a) && !isFloat(b)) { x = toBig(a); y = toBig(b); }
      else { x = toNumber(a); y = toNumber(b); }
    } else if (isStr(a) && isStr(b)) { x = a; y = b; }
    else if (isList(a) && isList(b)) {
      for (let i = 0; i < Math.min(a.length, b.length); i++) if (!pyEq(a[i], b[i])) return this.compare(op, a[i], b[i], line);
      x = a.length; y = b.length;
    } else throw new PyError('TypeError', `'${op}' not supported between instances of '${typeName(a)}' and '${typeName(b)}'`, line);
    switch (op) { case '<': return x < y; case '>': return x > y; case '<=': return x <= y; case '>=': return x >= y; }
  }

  call(f, args, kwargs, line) {
    if (f instanceof PyFunction) return this.callFunction(f, args, kwargs, line);
    if (f instanceof Builtin || f instanceof PyType) {
      try { return f.fn(args, kwargs, line); }
      catch (e) { if (e instanceof PyError && !e.line) e.line = line; throw e; }
    }
    throw new PyError('TypeError', `'${typeName(f)}' object is not callable`, line);
  }

  callFunction(f, args, kwargs, line) {
    const vars = new Map();
    const ps = f.params;
    if (args.length > ps.length) {
      const req = ps.filter(p => p.def === undefined).length;
      throw new PyError('TypeError', `${f.name}() takes ${req === ps.length ? ps.length : `from ${req} to ${ps.length}`} positional argument${ps.length === 1 ? '' : 's'} but ${args.length} ${args.length === 1 ? 'was' : 'were'} given`, line);
    }
    ps.forEach((p, i) => { if (i < args.length) vars.set(p.name, args[i]); });
    for (const k of Object.keys(kwargs)) {
      if (!ps.some(p => p.name === k)) throw new PyError('TypeError', `${f.name}() got an unexpected keyword argument '${k}'`, line);
      if (vars.has(k)) throw new PyError('TypeError', `${f.name}() got multiple values for argument '${k}'`, line);
      vars.set(k, kwargs[k]);
    }
    const missing = ps.filter(p => !vars.has(p.name) && p.def === undefined).map(p => p.name);
    if (missing.length) {
      const list = missing.length === 1 ? `'${missing[0]}'` : missing.slice(0, -1).map(m => `'${m}'`).join(', ') + ` and '${missing[missing.length - 1]}'`;
      throw new PyError('TypeError', `${f.name}() missing ${missing.length} required positional argument${missing.length > 1 ? 's' : ''}: ${list}`, line);
    }
    ps.forEach(p => { if (!vars.has(p.name)) vars.set(p.name, p.def); });
    if (++this.depth > 150) { this.depth = 0; throw new PyError('RecursionError', 'maximum recursion depth exceeded', line); }
    const scope = { vars, isGlobal: false, fn: f };
    let saved = this.curLine;
    try {
      this.execBlock(f.body, scope);
      return null;
    } catch (e) {
      if (e instanceof ReturnSig) return e.value;
      if (e instanceof BreakSig || e instanceof ContinueSig) throw new PyError('SyntaxError', `'${e instanceof BreakSig ? 'break' : 'continue'}' outside loop`, this.curLine);
      if (e instanceof PyError && !e.line) e.line = this.curLine;
      saved = null;
      throw e;
    } finally {
      this.depth = Math.max(0, this.depth - 1);
      if (saved !== null) this.curLine = saved;
    }
  }

  getAttr(obj, name, line) {
    if (obj instanceof Module) {
      if (name in obj.attrs) return obj.attrs[name];
      throw new PyError('AttributeError', `module '${obj.name}' has no attribute '${name}'`, line);
    }
    if (isStr(obj) && STR_METHODS[name]) return new Builtin(name, (a, k) => STR_METHODS[name].call(this, obj, a, k, line));
    if (isList(obj) && LIST_METHODS[name]) return new Builtin(name, (a, k) => LIST_METHODS[name].call(this, obj, a, k, line));
    if (obj instanceof Widget) {
      const m = this.widgetMethod(obj, name, line);
      if (m) return m;
      if (name in obj.props) return obj.props[name];
    }
    throw new PyError('AttributeError', `'${typeName(obj)}' object has no attribute '${name}'`, line);
  }

  getModule(name, line) {
    if (!this.modules) this.modules = {};
    if (this.modules[name]) return this.modules[name];
    let m;
    if (name === 'random') m = this.makeRandom();
    else if (name === 'math') m = makeMath();
    else if (name === 'tkinter' || name === 'Tkinter') m = this.makeTk();
    else if (name === 'time') m = new Module('time', { sleep: new Builtin('sleep', () => null), time: new Builtin('time', () => Date.now() / 1000) });
    else throw new PyError('ModuleNotFoundError', `No module named '${name}'`, line);
    this.modules[name] = m;
    return m;
  }

  /* ---------- eingebaute Funktionen ---------- */
  makeBuiltins() {
    const B = new Map();
    const def = (name, fn) => B.set(name, new Builtin(name, fn));
    const noKw = (name, k) => { const ks = Object.keys(k); if (ks.length) throw argErr(name, `takes no keyword arguments`); };
    def('print', (a, k) => {
      for (const key of Object.keys(k)) if (!['sep', 'end', 'flush', 'file'].includes(key)) throw new PyError('TypeError', `'${key}' is an invalid keyword argument for print()`);
      const sep = k.sep === undefined || k.sep === null ? ' ' : k.sep;
      const end = k.end === undefined || k.end === null ? '\n' : k.end;
      if (!isStr(sep)) throw new PyError('TypeError', `sep must be None or a string, not ${typeName(sep)}`);
      if (!isStr(end)) throw new PyError('TypeError', `end must be None or a string, not ${typeName(end)}`);
      this.out('out', a.map(pyStr).join(sep) + end);
      return null;
    });
    def('input', (a, k) => {
      noKw('input', k);
      if (a.length > 1) throw argErr('input', `expected at most 1 argument, got ${a.length}`);
      if (a.length) this.out('prompt', pyStr(a[0]));
      if (this.inputPos >= this.inputs.length) {
        if (this.opts.interactive) throw new NeedInput();
        throw new PyError('EOFError', 'EOF when reading a line');
      }
      const v = this.inputs[this.inputPos++];
      this.out('in', v + '\n');
      return v;
    });
    const intFn = (a, k) => {
      if (!a.length) return 0n;
      const v = a[0];
      if (isBool(v) || isInt(v)) return toBig(v);
      if (isFloat(v)) {
        if (Number.isNaN(v)) throw new PyError('ValueError', 'cannot convert float NaN to integer');
        if (!isFinite(v)) throw new PyError('OverflowError', 'cannot convert float infinity to integer');
        return BigInt(Math.trunc(v));
      }
      if (isStr(v)) {
        const t = v.trim().replace(/_/g, '');
        if (/^[+-]?\d+$/.test(t)) return BigInt(t);
        throw new PyError('ValueError', `invalid literal for int() with base 10: ${strRepr(v)}`);
      }
      throw new PyError('TypeError', `int() argument must be a string, a bytes-like object or a real number, not '${typeName(v)}'`);
    };
    const floatFn = (a) => {
      if (!a.length) return 0;
      const v = a[0];
      if (isNum(v)) return toNumber(v);
      if (isStr(v)) {
        const t = v.trim().replace(/_/g, '').toLowerCase();
        if (/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/.test(t)) return parseFloat(t);
        if (/^[+-]?(inf|infinity)$/.test(t)) return t.startsWith('-') ? -Infinity : Infinity;
        if (/^[+-]?nan$/.test(t)) return NaN;
        throw new PyError('ValueError', `could not convert string to float: ${strRepr(v)}`);
      }
      throw new PyError('TypeError', `float() argument must be a string or a real number, not '${typeName(v)}'`);
    };
    const strFn = (a) => a.length ? pyStr(a[0]) : '';
    const boolFn = (a) => a.length ? truthy(a[0]) : false;
    const listFn = (a) => a.length ? this.toArray(a[0], this.curLine) : [];
    B.set('int', new PyType('int', intFn));
    B.set('float', new PyType('float', floatFn));
    B.set('str', new PyType('str', strFn));
    B.set('bool', new PyType('bool', boolFn));
    B.set('list', new PyType('list', listFn));
    B.set('tuple', new PyType('tuple', a => new Tuple(a.length ? this.toArray(a[0], this.curLine) : [])));
    B.set('range', new PyType('range', (a) => {
      if (!a.length || a.length > 3) throw new PyError('TypeError', `range expected at least 1 argument, got ${a.length}`);
      for (const v of a) if (!isInt(v) && !isBool(v)) throw new PyError('TypeError', `'${typeName(v)}' object cannot be interpreted as an integer`);
      const n = a.map(toBig);
      const r = n.length === 1 ? new Range(0n, n[0], 1n) : new Range(n[0], n[1], n.length === 3 ? n[2] : 1n);
      if (r.step === 0n) throw new PyError('ValueError', 'range() arg 3 must not be zero');
      return r;
    }));
    def('round', (a, k) => {
      const nd = a.length > 1 ? a[1] : k.ndigits;
      if (!a.length) throw argErr('round', "missing required argument 'number' (pos 1)");
      if (!isNum(a[0])) throw new PyError('TypeError', `type ${typeName(a[0])} doesn't define __round__ method`);
      if (nd !== undefined && nd !== null && !isInt(nd) && !isBool(nd)) throw new PyError('TypeError', `'${typeName(nd)}' object cannot be interpreted as an integer`);
      return pyRound(a[0], nd === null ? undefined : nd);
    });
    def('len', (a) => {
      const v = a[0];
      if (isStr(v)) return BigInt([...v].length);
      if (isList(v)) return BigInt(v.length);
      if (v instanceof Tuple) return BigInt(v.items.length);
      if (v instanceof Range) return v.length;
      throw new PyError('TypeError', `object of type '${typeName(v)}' has no len()`);
    });
    def('abs', (a) => {
      const v = a[0];
      if (isFloat(v)) return Math.abs(v);
      if (isInt(v) || isBool(v)) { const b = toBig(v); return b < 0n ? -b : b; }
      throw new PyError('TypeError', `bad operand type for abs(): '${typeName(v)}'`);
    });
    const minmax = (name, better) => (a) => {
      const items = a.length === 1 ? this.toArray(a[0], this.curLine) : a;
      if (!items.length) throw new PyError('ValueError', `${name}() arg is an empty sequence`);
      return items.reduce((m, x) => this.compare(better, x, m, this.curLine) ? x : m);
    };
    def('min', minmax('min', '<'));
    def('max', minmax('max', '>'));
    def('sum', (a) => this.toArray(a[0], this.curLine).reduce((s, x) => this.binop('+', s, x, this.curLine), a.length > 1 ? a[1] : 0n));
    def('sorted', (a, k) => {
      const r = this.toArray(a[0], this.curLine).slice().sort((x, y) => this.compare('<', x, y, this.curLine) ? -1 : this.compare('>', x, y, this.curLine) ? 1 : 0);
      return k.reverse && truthy(k.reverse) ? r.reverse() : r;
    });
    def('type', (a) => new PyType(typeName(a[0]), () => { throw new PyError('TypeError', 'Typen aufrufen wird in Pyko nicht unterstützt'); }));
    def('format', (a) => formatSpec(a[0], a.length > 1 ? pyStr(a[1]) : ''));
    def('isinstance', (a) => {
      const t = a[1];
      const types = t instanceof Tuple ? t.items : [t];
      const tn = typeName(a[0]);
      return types.some(x => x instanceof PyType && (x.name === tn || (x.name === 'int' && tn === 'bool')));
    });
    def('chr', (a) => String.fromCodePoint(Number(toBig(a[0]))));
    def('ord', (a) => BigInt(pyStr(a[0]).codePointAt(0)));
    def('exit', () => { throw new ExitSig(); });
    def('quit', () => { throw new ExitSig(); });
    return B;
  }

  makeRandom() {
    const r = () => this.rand();
    return new Module('random', {
      randint: new Builtin('randint', (a) => {
        if (a.length !== 2) throw argErr('randint', `missing ${2 - a.length} required positional argument${a.length === 1 ? '' : 's'}`);
        if (!a.every(x => isInt(x) || isBool(x))) throw new PyError('ValueError', 'non-integer arg 1 for randrange()');
        const lo = toBig(a[0]), hi = toBig(a[1]);
        if (hi < lo) throw new PyError('ValueError', `empty range in randrange(${lo}, ${hi + 1n})`);
        return lo + BigInt(Math.floor(r() * Number(hi - lo + 1n)));
      }),
      random: new Builtin('random', () => r()),
      uniform: new Builtin('uniform', (a) => toNumber(a[0]) + (toNumber(a[1]) - toNumber(a[0])) * r()),
      choice: new Builtin('choice', (a) => { const s = this.toArray(a[0], this.curLine); if (!s.length) throw new PyError('IndexError', 'Cannot choose from an empty sequence'); return s[Math.floor(r() * s.length)]; }),
      shuffle: new Builtin('shuffle', (a) => { const s = a[0]; for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; } return null; }),
      seed: new Builtin('seed', () => null),
    });
  }

  /* ---------- tkinter (simuliert) ---------- */
  makeTk() {
    const consts = { W: 'w', E: 'e', N: 'n', S: 's', NW: 'nw', NE: 'ne', SW: 'sw', SE: 'se', NS: 'ns', EW: 'ew', NSEW: 'nsew', CENTER: 'center', SUNKEN: 'sunken', RAISED: 'raised', GROOVE: 'groove', RIDGE: 'ridge', FLAT: 'flat', SOLID: 'solid', END: 'end', INSERT: 'insert', LEFT: 'left', RIGHT: 'right', TOP: 'top', BOTTOM: 'bottom', BOTH: 'both', X: 'x', Y: 'y', NORMAL: 'normal', DISABLED: 'disabled' };
    const attrs = Object.assign({}, consts);
    const ensureGui = () => { if (!this.gui) this.gui = { title: 'tk', widgets: [], props: {}, root: null }; return this.gui; };
    attrs.Tk = new Builtin('Tk', () => {
      const g = ensureGui();
      const w = new Widget('Tk', {});
      g.root = w;
      return w;
    });
    for (const kind of ['Label', 'Entry', 'Button', 'Frame', 'Checkbutton', 'Text']) {
      attrs[kind] = new Builtin(kind, (a, k) => {
        if (!a.length && !this.gui) ensureGui();
        if (a.length && !(a[0] instanceof Widget)) throw new PyError('TypeError', `${kind}(): Das erste Argument muss das Fenster sein, z. B. ${kind}(fenster, ...)`);
        const g = ensureGui();
        const w = new Widget(kind, Object.assign({}, k));
        w.parent = a[0] || null;
        if ('textvariable' in k) throw new PyError('NotImplementedError', 'textvariable wird in Pyko nicht unterstützt – nutze .config(text=...) bzw. .get()');
        g.widgets.push(w);
        return w;
      });
    }
    attrs.messagebox = new Module('messagebox', {
      showinfo: new Builtin('showinfo', (a) => { this.out('out', `[Info] ${a.map(pyStr).join(': ')}\n`); return 'ok'; }),
      showerror: new Builtin('showerror', (a) => { this.out('out', `[Fehler] ${a.map(pyStr).join(': ')}\n`); return 'ok'; }),
      showwarning: new Builtin('showwarning', (a) => { this.out('out', `[Warnung] ${a.map(pyStr).join(': ')}\n`); return 'ok'; }),
    });
    return new Module('tkinter', attrs);
  }

  widgetMethod(w, name, line) {
    const g = this.gui;
    const B = (fn) => new Builtin(name, fn);
    if (w.kind === 'Tk') {
      switch (name) {
        case 'title': return B((a) => { if (a.length) g.title = pyStr(a[0]); return a.length ? null : g.title; });
        case 'geometry': return B((a) => { if (a.length) g.props.geometry = pyStr(a[0]); return null; });
        case 'mainloop': case 'resizable': case 'update': case 'minsize': case 'maxsize': case 'iconbitmap': return B(() => null);
        case 'config': case 'configure': return B((a, k) => { Object.assign(g.props, k); return null; });
        case 'destroy': case 'quit': return B(() => { g.closed = true; return null; });
      }
      return null;
    }
    switch (name) {
      case 'grid': return B((a, k) => { w.grid = { row: Number(toBig(k.row || 0n)), column: Number(toBig(k.column || 0n)), columnspan: Number(toBig(k.columnspan || 1n)), rowspan: Number(toBig(k.rowspan || 1n)), sticky: k.sticky || '', padx: k.padx, pady: k.pady }; w.pack = null; return null; });
      case 'pack': return B((a, k) => { w.pack = Object.assign({ order: ++this.packOrder || (this.packOrder = 1) }, k); w.grid = null; return null; });
      case 'place': return B((a, k) => { w.place = k; return null; });
      case 'config': case 'configure': return B((a, k) => { Object.assign(w.props, k); return null; });
      case 'cget': return B((a) => { const v = w.props[pyStr(a[0])]; return v === undefined ? '' : v; });
      case 'destroy': case 'grid_forget': case 'pack_forget': return B(() => { w.hidden = true; return null; });
      case 'focus': case 'focus_set': case 'bind': return B(() => null);
    }
    if (w.kind === 'Entry' || w.kind === 'Text') {
      switch (name) {
        case 'get': return B(() => w.value);
        case 'insert': return B((a) => {
          const idx = a[0], text = pyStr(a[1] === undefined ? '' : a[1]);
          const pos = idx === 'end' || (isStr(idx) && idx.startsWith('end')) ? w.value.length : Math.min(w.value.length, Math.max(0, Number(isStr(idx) ? parseInt(idx, 10) || 0 : toBig(idx))));
          w.value = w.value.slice(0, pos) + text + w.value.slice(pos); return null;
        });
        case 'delete': return B((a) => {
          const toPos = v => v === undefined ? null : (v === 'end' || (isStr(v) && v.startsWith('end')) ? w.value.length : Number(isStr(v) ? parseInt(v, 10) || 0 : toBig(v)));
          const from = toPos(a[0]) || 0, to = toPos(a[1]);
          w.value = w.value.slice(0, from) + (to === null ? w.value.slice(from + 1) : w.value.slice(to)); return null;
        });
      }
    }
    return null;
  }

  /* ---------- Fehlerbeschreibung ---------- */
  describe(e, code) {
    const lines = code.replace(/\r\n?/g, '\n').split('\n');
    if (!(e instanceof PyError)) {
      if (e instanceof RangeError) e = new PyError('RecursionError', 'maximum recursion depth exceeded', this.curLine);
      else e = new PyError('InternalError', 'Interner Fehler in Pyko: ' + (e && e.message), this.curLine);
    }
    const line = e.line || this.curLine || 1;
    const src = (lines[line - 1] || '').trim();
    let text;
    if (e.pyType === 'Endlosschleife' || e.pyType === 'Ausgabelimit') text = `Programm angehalten (Zeile ${line}): ${e.message}`;
    else if (e.pyType === 'SyntaxError' || e.pyType === 'IndentationError') text = `  File "<main>", line ${line}\n    ${src}\n${e.pyType}: ${e.message}`;
    else text = `Traceback (most recent call last):\n  File "<main>", line ${line}, in <module>\n    ${src}\n${e.pyType}: ${e.message}`;
    return { type: e.pyType, message: e.message, line, hint: hintFor(e.pyType, e.message, src), text };
  }
}

function makeMath() {
  const f = (name, fn) => new Builtin(name, (a) => {
    const x = toNumber(a[0]);
    if (!isNum(a[0])) throw new PyError('TypeError', `must be real number, not ${typeName(a[0])}`);
    return fn(x, a);
  });
  return new Module('math', {
    pi: Math.PI, e: Math.E, inf: Infinity, nan: NaN, tau: 2 * Math.PI,
    sqrt: f('sqrt', x => { if (x < 0) throw new PyError('ValueError', 'math domain error'); return Math.sqrt(x); }),
    floor: f('floor', x => BigInt(Math.floor(x))),
    ceil: f('ceil', x => BigInt(Math.ceil(x))),
    trunc: f('trunc', x => BigInt(Math.trunc(x))),
    fabs: f('fabs', x => Math.abs(x)),
    pow: f('pow', (x, a) => Math.pow(x, toNumber(a[1]))),
    sin: f('sin', Math.sin), cos: f('cos', Math.cos), tan: f('tan', Math.tan),
    log: f('log', (x, a) => { if (x <= 0) throw new PyError('ValueError', 'math domain error'); return a.length > 1 ? Math.log(x) / Math.log(toNumber(a[1])) : Math.log(x); }),
    log10: f('log10', x => Math.log10(x)),
  });
}

/* ---------- String- und Listenmethoden ---------- */
const STR_METHODS = {
  upper(s) { return s.toUpperCase(); },
  lower(s) { return s.toLowerCase(); },
  strip(s, a) { return a.length && a[0] !== null ? trimChars(s, a[0], 3) : s.trim(); },
  lstrip(s, a) { return a.length && a[0] !== null ? trimChars(s, a[0], 1) : s.replace(/^\s+/, ''); },
  rstrip(s, a) { return a.length && a[0] !== null ? trimChars(s, a[0], 2) : s.replace(/\s+$/, ''); },
  capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); },
  title(s) { return s.replace(/\p{L}+/gu, w => w[0].toUpperCase() + w.slice(1).toLowerCase()); },
  replace(s, a) { return s.split(pyStr(a[0])).join(pyStr(a[1])); },
  split(s, a) { if (!a.length || a[0] === null) return s.trim() ? s.trim().split(/\s+/) : []; return s.split(pyStr(a[0])); },
  join(s, a) {
    const items = this.toArray(a[0], this.curLine);
    items.forEach((x, i) => { if (!isStr(x)) throw new PyError('TypeError', `sequence item ${i}: expected str instance, ${typeName(x)} found`); });
    return items.join(s);
  },
  startswith(s, a) { return s.startsWith(pyStr(a[0])); },
  endswith(s, a) { return s.endsWith(pyStr(a[0])); },
  find(s, a) { return BigInt(s.indexOf(pyStr(a[0]))); },
  count(s, a) { const t = pyStr(a[0]); return t ? BigInt(s.split(t).length - 1) : BigInt(s.length + 1); },
  isdigit(s) { return /^\d+$/.test(s); },
  isnumeric(s) { return /^\d+$/.test(s); },
  isalpha(s) { return /^\p{L}+$/u.test(s); },
  isupper(s) { return /\p{Lu}/u.test(s) && s === s.toUpperCase(); },
  islower(s) { return /\p{Ll}/u.test(s) && s === s.toLowerCase(); },
  zfill(s, a) { return s.padStart(Number(toBig(a[0])), '0'); },
  center(s, a) { const w = Number(toBig(a[0])); const p = Math.max(0, w - s.length); const f = a[1] || ' '; return f.repeat(Math.floor(p / 2)) + s + f.repeat(Math.ceil(p / 2)); },
  format(s, a, k) {
    let auto = 0;
    return s.replace(/\{\{|\}\}|\{([^{}:!]*)(?:![rs])?(?::([^{}]*))?\}/g, (m, key, spec) => {
      if (m === '{{') return '{';
      if (m === '}}') return '}';
      let v;
      if (key === '' || key === undefined) v = a[auto++];
      else if (/^\d+$/.test(key)) v = a[+key];
      else v = k[key];
      if (v === undefined) throw new PyError(key && !/^\d+$/.test(key) ? 'KeyError' : 'IndexError', key && !/^\d+$/.test(key) ? `'${key}'` : 'Replacement index out of range for positional args tuple');
      return formatSpec(v, spec || '');
    });
  },
};
function trimChars(s, chars, mode) {
  chars = pyStr(chars);
  let a = 0, b = s.length;
  if (mode & 1) while (a < b && chars.includes(s[a])) a++;
  if (mode & 2) while (b > a && chars.includes(s[b - 1])) b--;
  return s.slice(a, b);
}
const LIST_METHODS = {
  append(l, a) { l.push(a[0]); return null; },
  extend(l, a) { l.push(...this.toArray(a[0], this.curLine)); return null; },
  insert(l, a) { let i = Number(toBig(a[0])); if (i < 0) i = Math.max(0, l.length + i); l.splice(i, 0, a[1]); return null; },
  pop(l, a, k, line) {
    if (!l.length) throw new PyError('IndexError', 'pop from empty list', line);
    const i = a.length ? this.index(l, a[0], line, 'pop') : l.length - 1;
    return l.splice(i, 1)[0];
  },
  remove(l, a, k, line) { const i = l.findIndex(x => pyEq(x, a[0])); if (i < 0) throw new PyError('ValueError', 'list.remove(x): x not in list', line); l.splice(i, 1); return null; },
  index(l, a, k, line) { const i = l.findIndex(x => pyEq(x, a[0])); if (i < 0) throw new PyError('ValueError', `${pyRepr(a[0])} is not in list`, line); return BigInt(i); },
  count(l, a) { return BigInt(l.filter(x => pyEq(x, a[0])).length); },
  sort(l, a, k) { l.sort((x, y) => this.compare('<', x, y, this.curLine) ? -1 : this.compare('>', x, y, this.curLine) ? 1 : 0); if (k.reverse && truthy(k.reverse)) l.reverse(); return null; },
  reverse(l) { l.reverse(); return null; },
  clear(l) { l.length = 0; return null; },
  copy(l) { return l.slice(); },
};

/* ---------- deutsche Tipps ---------- */
function hintFor(type, msg, src) {
  let m;
  switch (type) {
    case 'NameError':
      m = /name '(.+)' is not defined/.exec(msg);
      if (m) {
        const n = m[1];
        if (n === 'true' || n === 'false') return 'Wahrheitswerte schreibt man in Python groß: True und False.';
        if (n === 'Print' || n === 'PRINT') return 'print schreibt man klein: print(...)';
        if (n === 'Input') return 'input schreibt man klein: input(...)';
        if (['Tk', 'Label', 'Entry', 'Button', 'W', 'SUNKEN'].includes(n)) return 'Die GUI-Bausteine kommen aus tkinter. Schreibe ganz oben: from tkinter import *';
        if (n === 'randint') return 'randint kommt aus dem Modul random. Schreibe oben: from random import *';
        if (n === 'pi') return 'pi kommt aus dem Modul math (from math import pi) – oder du legst selbst eine Variable pi = 3.14159 an.';
        if (/^[A-Za-zÄÖÜäöüß]+$/.test(n) && src && new RegExp('print\\s*\\(\\s*' + n).test(src)) return `„${n}“ ist keine Variable. Texte müssen in Anführungszeichen stehen: "${n}"`;
        return `Die Variable oder Funktion „${n}“ gibt es (noch) nicht. Prüfe die Schreibweise (Groß-/Kleinschreibung!) und ob du ihr vorher einen Wert zugewiesen hast.`;
      }
      break;
    case 'TypeError':
      if (/unsupported operand type\(s\) for .+: 'str' and '(int|float)'|unsupported operand type\(s\) for .+: '(int|float)' and 'str'/.test(msg)) return 'Hier wird mit Text (str) gerechnet. input() liefert immer Text – wandle ihn mit int(...) oder float(...) in eine Zahl um.';
      if (/can only concatenate str/.test(msg)) return 'Text und Zahl kann man nicht mit + verbinden. Trenne sie in print(...) mit Kommas oder wandle die Zahl mit str(...) um.';
      if (/not supported between instances of 'str' and '(int|float)'|not supported between instances of '(int|float)' and 'str'/.test(msg)) return 'Du vergleichst Text mit einer Zahl. Hast du bei input(...) das int(...) bzw. float(...) vergessen?';
      if (/can't multiply sequence/.test(msg)) return 'Text kann man nicht mit Text malnehmen. Wandle Eingaben mit int(...) oder float(...) in Zahlen um.';
      if (/missing \d+ required positional argument/.test(msg)) return 'Beim Aufruf der Funktion fehlen Parameter. Gib in den Klammern so viele Werte an, wie die Funktion bei def erwartet.';
      if (/takes .* positional argument/.test(msg)) return 'Du übergibst der Funktion zu viele Werte. Vergleiche den Aufruf mit der Zeile def ...';
      if (/is not iterable/.test(msg)) return 'Eine for-Schleife braucht eine Liste oder range(...). Für 10 Durchläufe: for i in range(10):';
      if (/object is not callable/.test(msg)) return 'Hier wird etwas wie eine Funktion aufgerufen, das keine ist. Hast du einen Funktionsnamen (z. B. print) als Variablennamen benutzt? Oder fehlt ein * beim Malnehmen?';
      if (/cannot be interpreted as an integer/.test(msg)) return 'range() braucht Ganzzahlen. Nutze int(...) statt float(...).';
      break;
    case 'ValueError':
      if (/could not convert string to float: '.*,.*'/.test(msg) || /invalid literal for int\(\) with base 10: '.*,.*'/.test(msg)) return 'Dezimalzahlen werden in Python mit Punkt geschrieben: 3.5 statt 3,5.';
      if (/invalid literal for int\(\) with base 10: '-?\d+\.\d*'/.test(msg)) return 'int() kann nur Ganzzahlen umwandeln. Für Kommazahlen nimm float(...).';
      if (/invalid literal for int|could not convert string to float/.test(msg)) return 'Die Eingabe ist keine Zahl. Gib nur Ziffern ein (Dezimalzahlen mit Punkt).';
      if (/unpack/.test(msg)) return 'Links und rechts vom = stehen unterschiedlich viele Werte.';
      break;
    case 'SyntaxError':
      if (/invalid character '[„“”‚‘’«»]'/.test(msg)) return 'Verwende gerade Anführungszeichen " statt „ “ (passiert oft beim Kopieren aus Word).';
      if (/expected ':'/.test(msg)) return 'Nach if, elif, else, for, while und def muss am Zeilenende ein Doppelpunkt stehen.';
      if (/Maybe you meant '=='/.test(msg)) return 'Zum Vergleichen nimmt man ==. Ein einzelnes = ist eine Zuweisung.';
      if (/unterminated string literal/.test(msg)) return 'Ein Text wurde geöffnet, aber nicht geschlossen. Prüfe die Anführungszeichen.';
      if (/unterminated triple-quoted/.test(msg)) return 'Ein Text mit drei Anführungszeichen wurde nicht geschlossen.';
      if (/was never closed/.test(msg)) return 'Eine Klammer wurde geöffnet, aber nicht wieder geschlossen.';
      if (/unmatched|does not match opening/.test(msg)) return 'Die Klammern passen nicht zusammen. Zähle öffnende und schließende Klammern.';
      if (/forgot a comma/.test(msg)) return 'Zwischen den Teilen in den Klammern fehlt vermutlich ein Komma, z. B. print("Alter:", alter).';
      if (/Missing parentheses in call to 'print'/.test(msg)) return 'In Python 3 braucht print Klammern: print("Text")';
      if (/cannot assign to/.test(msg)) return 'Links vom = muss ein Variablenname stehen, rechts der Wert: ergebnis = 3 + 4';
      if (/'return' outside function/.test(msg)) return 'return darf nur innerhalb einer Funktion (def ...) stehen.';
      if (/invalid decimal literal/.test(msg)) return 'Variablennamen dürfen nicht mit einer Ziffer beginnen.';
      if (/outside loop/.test(msg)) return 'break und continue gehören in eine Schleife.';
      return 'Python versteht diese Zeile nicht. Prüfe Klammern, Anführungszeichen, Doppelpunkte und Schreibweise.';
    case 'IndentationError':
      if (/expected an indented block/.test(msg)) return 'Die Zeilen nach dem Doppelpunkt müssen eingerückt sein (4 Leerzeichen oder Tab).';
      if (/unexpected indent/.test(msg)) return 'Diese Zeile ist eingerückt, obwohl hier kein neuer Block beginnt.';
      if (/unindent/.test(msg)) return 'Die Einrückung passt zu keiner Ebene darüber. Rücke gleichmäßig ein (immer 4 Leerzeichen).';
      break;
    case 'ZeroDivisionError': return 'Durch 0 kann man nicht teilen.';
    case 'UnboundLocalError': return 'Du veränderst in einer Funktion eine Variable von außerhalb. Schreibe am Anfang der Funktion: global ' + ((/variable '(.+?)'/.exec(msg) || [])[1] || 'name');
    case 'EOFError': return 'Das Programm wartet auf eine Eingabe, aber es ist keine mehr da.';
    case 'Endlosschleife': return 'Vermutlich eine Endlosschleife: Ändert sich die Bedingung der while-Schleife irgendwann? (z. B. zahl = zahl + 1 vergessen)';
    case 'RecursionError': return 'Eine Funktion ruft sich immer wieder selbst auf.';
    case 'IndexError': return 'Diese Stelle gibt es nicht. Die Zählung beginnt bei 0.';
    case 'ModuleNotFoundError': return 'Dieses Modul gibt es in Pyko nicht. Verfügbar sind: random, math, tkinter, time.';
    case 'AttributeError': return 'Diese Methode oder Eigenschaft gibt es für diesen Datentyp nicht. Prüfe die Schreibweise.';
  }
  return '';
}

/* ================= öffentliche Schnittstelle ================= */
function run(code, opts = {}) {
  const interp = new Interp(opts);
  const res = { segments: interp.segments, stdout: '', transcript: '', error: null, needInput: false, gui: null, session: null };
  try {
    const ast = parse(code);
    interp.execBlock(ast, interp.globalScope);
  } catch (e) {
    if (e instanceof NeedInput) res.needInput = true;
    else if (e instanceof ExitSig) { /* exit() */ }
    else if (e instanceof BreakSig || e instanceof ContinueSig) res.error = interp.describe(new PyError('SyntaxError', `'${e instanceof BreakSig ? 'break' : 'continue'}' outside loop`, interp.curLine), code);
    else if (e instanceof ReturnSig) res.error = interp.describe(new PyError('SyntaxError', "'return' outside function", interp.curLine), code);
    else res.error = interp.describe(e, code);
  }
  const join = segs => segs.map(s => s.text).join('');
  res.stdout = join(interp.segments.filter(s => s.kind === 'out'));
  res.transcript = join(interp.segments);
  res.gui = interp.gui;
  res.session = {
    call(fn) {
      const start = interp.segments.length;
      const before = interp.segments.length ? interp.segments[interp.segments.length - 1].text.length : 0;
      interp.steps = 0;
      let error = null;
      try { if (fn !== null && fn !== undefined) interp.call(fn, [], {}, interp.curLine); }
      catch (e) {
        if (e instanceof ExitSig) { if (interp.gui) interp.gui.closed = true; }
        else if (e instanceof NeedInput || (e instanceof PyError && e.pyType === 'EOFError')) error = interp.describe(new PyError('EOFError', 'input() funktioniert in einer GUI nicht – nutze Eingabefelder (Entry).', interp.curLine), code);
        else error = interp.describe(e, code);
      }
      // neue Ausgaben: auch Text, der an das letzte Segment angehängt wurde
      const segs = interp.segments.slice(Math.max(0, start - 1)).map((s, i) => i === 0 && start > 0 ? Object.assign({}, s, { text: s.text.slice(before) }) : s).filter(s => s.text);
      return { segments: segs, error };
    },
  };
  return res;
}

function syntaxCheck(code) {
  try { parse(code); return null; }
  catch (e) { if (e instanceof PyError) return new Interp({}).describe(e, code); throw e; }
}

const api = { run, format: pyStr, repr: pyRepr, syntaxCheck, KEYWORDS };
root.MiniPy = api;
})(typeof window !== 'undefined' ? window : globalThis);
