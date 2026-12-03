// Standard Excel BIFF8 indexed color palette (0..63)
const EXCEL_INDEXED_PALETTE = [
  '000000', 'FFFFFF', 'FF0000', '00FF00', '0000FF', 'FFFF00', 'FF00FF', '00FFFF',
  '000000', 'FFFFFF', 'FF0000', '00FF00', '0000FF', 'FFFF00', 'FF00FF', '00FFFF',
  '800000', '008000', '000080', '808000', '800080', '008080', 'C0C0C0', '808080',
  '9999FF', '993366', 'FFFFCC', 'CCFFFF', '660066', 'FF8080', '0066CC', 'CCCCFF',
  '000080', 'FF00FF', 'FFFF00', '00FFFF', '800080', '800000', '008080', '0000FF',
  '00CCFF', 'CCFFFF', 'CCFFCC', 'FFFF99', '99CCFF', 'FF99CC', 'CC99FF', 'FFCC99',
  '3366FF', '33CCCC', '99CC00', 'FFCC00', 'FF9900', 'FF6600', '666699', '969696',
  '003366', '339966', '003300', '333300', '993300', '993366', '333399', '333333',
];

function normalizeHex(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const clean = raw.replace('#', '').trim().toUpperCase();
  if (clean.length === 8 && /^[0-9A-F]{8}$/.test(clean)) return `#${clean.slice(2)}`;
  if (clean.length === 6 && /^[0-9A-F]{6}$/.test(clean)) return `#${clean}`;
  return null;
}

function applyTint(hex, tint) {
  if (!hex || typeof tint !== 'number' || tint === 0) return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  const adjust = (ch) => {
    const val = tint < 0 ? ch * (1 + tint) : ch + (255 - ch) * tint;
    return Math.max(0, Math.min(255, Math.round(val)));
  };

  const toHex = (v) => v.toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(adjust(r))}${toHex(adjust(g))}${toHex(adjust(b))}`;
}

function resolveColorObj(colorObj, themeScheme, customPalette) {
  if (!colorObj || typeof colorObj !== 'object') return null;

  if (colorObj.rgb) {
    return normalizeHex(colorObj.rgb);
  }

  if (typeof colorObj.theme === 'number' && Array.isArray(themeScheme)) {
    const entry = themeScheme[colorObj.theme];
    const baseHex = normalizeHex(entry?.rgb);
    if (baseHex) return applyTint(baseHex, colorObj.tint || 0);
  }

  if (typeof colorObj.indexed === 'number') {
    return resolvePaletteIndex(colorObj.indexed, customPalette);
  }

  return null;
}

function resolvePaletteIndex(icv, customPalette) {
  if (typeof icv !== 'number' || icv === 32767 || icv === 64 || icv === 65) return null;
  if (customPalette && icv >= 8 && icv - 8 < customPalette.length) {
    return `#${customPalette[icv - 8]}`;
  }
  if (icv >= 0 && icv < EXCEL_INDEXED_PALETTE.length) {
    return `#${EXCEL_INDEXED_PALETTE[icv]}`;
  }
  return null;
}

function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  let s = 0;
  let h = 0;
  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  return { h, s, l };
}

/**
 * Adapts an original Excel font hex color for crisp legibility on our dark NOC canvas (#0B0F19).
 * - Black / automatic -> returns null (uses default #E2E8F0)
 * - Red / Blue / Violet-Magenta / Green / Amber -> luminous NOC equivalents
 */
export function adaptFontColorForDarkNoc(rawHex) {
  const hex = normalizeHex(rawHex);
  if (!hex) return null;

  const { h, s, l } = hexToHsl(hex);

  // Achromatic (black, gray, white)
  if (s < 0.14) {
    if (l < 0.32) return null; // Black / charcoal -> default light NOC text (#E2E8F0)
    if (l >= 0.78) return '#F8FAFC'; // White / light gray -> crisp white
    return '#94A3B8'; // Medium gray
  }

  // Chromatic operational colors adapted with high luminance for dark backgrounds
  if (h >= 340 || h < 18) return '#FF6B6B'; // Red (actual / baja)
  if (h >= 18 && h < 52) return '#FBBF24'; // Orange / Amber
  if (h >= 52 && h < 75) return '#FDE047'; // Yellow
  if (h >= 75 && h < 165) return '#4ADE80'; // Green
  if (h >= 165 && h < 200) return '#22D3EE'; // Cyan / Teal
  if (h >= 200 && h < 262) return '#60A5FA'; // Blue (nueva asignación)
  return '#E879F9'; // Violet / Magenta (MODIFICACION)
}

/**
 * Converts an Excel fill hex color into a subtle NOC-friendly translucent tint
 * so titles & highlights remain distinguishable without clashing with the dark theme
 * or blocking row/cell hover effects.
 */
export function adaptFillToSubtleNocTint(rawHex) {
  const hex = normalizeHex(rawHex);
  if (!hex || hex === '#FFFFFF') return null;

  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const { s, l } = hexToHsl(hex);

  // Neutral grays (title banners / subtle dividers)
  if (s < 0.12) {
    return 'rgba(148, 163, 184, 0.12)';
  }

  // Dark saturated fills (like #800080 purple section headers)
  if (l < 0.45) {
    return `rgba(${r}, ${g}, ${b}, 0.34)`;
  }

  // Light pastel fills (#FEDADA pink, #D7E4BD green, #FFFF00 yellow)
  return `rgba(${r}, ${g}, ${b}, 0.15)`;
}

/**
 * Extracts per-cell font color and bold flag directly from a BIFF8 (.xls) Workbook stream
 * via SheetJS's built-in CFB reader (since SheetJS CE omits cell.s.font on .xls).
 */
function extractBiff8FontMap(XLSX, arrayBuffer) {
  const result = {};
  try {
    if (!XLSX?.CFB) return result;
    const u8 = new Uint8Array(arrayBuffer);
    // OLE2 / CFB signature: D0 CF 11 E0 A1 B1 1A E1
    if (u8.length < 8 || u8[0] !== 0xd0 || u8[1] !== 0xcf || u8[2] !== 0x11 || u8[3] !== 0xe0) {
      return result;
    }

    const cfb = XLSX.CFB.read(u8, { type: 'array' });
    const entry = XLSX.CFB.find(cfb, '/Workbook') || XLSX.CFB.find(cfb, '/Book');
    if (!entry?.content) return result;

    const bytes = new Uint8Array(entry.content);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

    const fonts = [];
    const xfs = [];
    const sheetNames = [];
    const sheetMapsByIndex = [];
    let customPalette = null;
    let pos = 0;
    let inGlobals = true;
    let currentSheetMap = null;

    const assignCell = (r, c, ixfe) => {
      if (!currentSheetMap) return;
      const xf = xfs[ixfe];
      if (!xf) return;
      const font = fonts[xf.ifnt];
      if (!font) return;
      const rawHex = resolvePaletteIndex(font.icv, customPalette);
      if (rawHex || font.bold) {
        currentSheetMap[`${r},${c}`] = { hex: rawHex, bold: font.bold };
      }
    };

    while (pos + 4 <= bytes.length) {
      const recId = view.getUint16(pos, true);
      const recLen = view.getUint16(pos + 2, true);
      const start = pos + 4;
      pos = start + recLen;
      if (pos > bytes.length) break;

      if (recId === 0x0809 && recLen >= 4) {
        // BOF
        const dt = view.getUint16(start + 2, true);
        if (dt === 0x0005) {
          inGlobals = true;
        } else {
          inGlobals = false;
          currentSheetMap = {};
          sheetMapsByIndex.push(currentSheetMap);
        }
      } else if (inGlobals && recId === 0x0031 && recLen >= 8) {
        // FONT (BIFF8 quirk: index 4 is reserved/skipped)
        if (fonts.length === 4) fonts.push(null);
        const icv = view.getUint16(start + 4, true);
        const bls = view.getUint16(start + 6, true);
        fonts.push({ icv, bold: bls >= 600 });
      } else if (inGlobals && recId === 0x00e0 && recLen >= 2) {
        // XF
        const ifnt = view.getUint16(start, true);
        xfs.push({ ifnt });
      } else if (inGlobals && recId === 0x0092 && recLen >= 2) {
        // PALETTE
        const ccv = view.getUint16(start, true);
        customPalette = [];
        for (let i = 0; i < ccv && start + 2 + i * 4 + 2 < pos; i++) {
          const r = bytes[start + 2 + i * 4];
          const g = bytes[start + 2 + i * 4 + 1];
          const b = bytes[start + 2 + i * 4 + 2];
          customPalette.push(
            [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()
          );
        }
      } else if (inGlobals && recId === 0x0085 && recLen >= 8) {
        // BOUNDSHEET
        const cch = bytes[start + 6];
        const flags = bytes[start + 7];
        let name = '';
        if (flags & 1) {
          for (let i = 0; i < cch && start + 8 + i * 2 + 1 < pos; i++) {
            name += String.fromCharCode(view.getUint16(start + 8 + i * 2, true));
          }
        } else {
          for (let i = 0; i < cch && start + 8 + i < pos; i++) {
            name += String.fromCharCode(bytes[start + 8 + i]);
          }
        }
        sheetNames.push(name);
      } else if (
        !inGlobals &&
        currentSheetMap &&
        recLen >= 6 &&
        (recId === 0x00fd || // LABELSST
          recId === 0x0204 || // LABEL
          recId === 0x027e || // RK
          recId === 0x0203 || // NUMBER
          recId === 0x0006 || // FORMULA
          recId === 0x0205 || // BOOLERR
          recId === 0x0201) // BLANK
      ) {
        const r = view.getUint16(start, true);
        const c = view.getUint16(start + 2, true);
        const ixfe = view.getUint16(start + 4, true);
        assignCell(r, c, ixfe);
      } else if (!inGlobals && currentSheetMap && recId === 0x00bd && recLen >= 10) {
        // MULRK
        const r = view.getUint16(start, true);
        const cFirst = view.getUint16(start + 2, true);
        const count = Math.floor((recLen - 6) / 6);
        for (let i = 0; i < count; i++) {
          const ixfe = view.getUint16(start + 4 + i * 6, true);
          assignCell(r, cFirst + i, ixfe);
        }
      } else if (!inGlobals && currentSheetMap && recId === 0x00be && recLen >= 8) {
        // MULBLANK
        const r = view.getUint16(start, true);
        const cFirst = view.getUint16(start + 2, true);
        const count = Math.floor((recLen - 6) / 2);
        for (let i = 0; i < count; i++) {
          const ixfe = view.getUint16(start + 4 + i * 2, true);
          assignCell(r, cFirst + i, ixfe);
        }
      }
    }

    sheetNames.forEach((name, idx) => {
      if (sheetMapsByIndex[idx]) {
        result[name] = sheetMapsByIndex[idx];
      }
    });
  } catch {
    // Graceful fallback if binary parsing fails
  }
  return result;
}

/**
 * Extracts per-cell font color and bold flag from an OOXML (.xlsx) zip via DOMParser
 * when SheetJS CE doesn't expose cell.s.font directly.
 */
function extractOoxmlFontMap(XLSX, arrayBuffer, workbookSheetNames, themeScheme) {
  const result = {};
  try {
    if (!XLSX?.CFB || typeof DOMParser === 'undefined') return result;
    const u8 = new Uint8Array(arrayBuffer);
    // ZIP signature: PK\x03\x04
    if (u8.length < 4 || u8[0] !== 0x50 || u8[1] !== 0x4b) return result;

    const zip = XLSX.CFB.read(u8, { type: 'array' });
    const stylesEntry = XLSX.CFB.find(zip, '/xl/styles.xml');
    if (!stylesEntry?.content) return result;

    const decoder = new TextDecoder('utf-8');
    const parser = new DOMParser();
    const stylesDoc = parser.parseFromString(decoder.decode(new Uint8Array(stylesEntry.content)), 'text/xml');

    const fontNodes = Array.from(stylesDoc.getElementsByTagName('font'));
    const fonts = fontNodes.map((node) => {
      const bold = node.getElementsByTagName('b').length > 0;
      const colorEl = node.getElementsByTagName('color')[0];
      let hex = null;
      if (colorEl) {
        const rgb = colorEl.getAttribute('rgb');
        const theme = colorEl.getAttribute('theme');
        const tint = colorEl.getAttribute('tint');
        const indexed = colorEl.getAttribute('indexed');
        hex = resolveColorObj(
          {
            rgb: rgb || undefined,
            theme: theme !== null ? Number(theme) : undefined,
            tint: tint !== null ? Number(tint) : undefined,
            indexed: indexed !== null ? Number(indexed) : undefined,
          },
          themeScheme,
          null
        );
      }
      return { hex, bold };
    });

    const cellXfsNode = stylesDoc.getElementsByTagName('cellXfs')[0];
    const xfNodes = cellXfsNode ? Array.from(cellXfsNode.getElementsByTagName('xf')) : [];
    const xfs = xfNodes.map((xf) => ({
      fontId: Number(xf.getAttribute('fontId') || 0),
    }));

    workbookSheetNames.forEach((sheetName, idx) => {
      const sheetEntry = XLSX.CFB.find(zip, `/xl/worksheets/sheet${idx + 1}.xml`);
      if (!sheetEntry?.content) return;
      const sheetDoc = parser.parseFromString(decoder.decode(new Uint8Array(sheetEntry.content)), 'text/xml');
      const map = {};
      const cellNodes = sheetDoc.getElementsByTagName('c');
      for (let i = 0; i < cellNodes.length; i++) {
        const cEl = cellNodes[i];
        const ref = cEl.getAttribute('r');
        const sAttr = cEl.getAttribute('s');
        if (!ref || sAttr === null) continue;
        const xf = xfs[Number(sAttr)];
        const font = xf ? fonts[xf.fontId] : null;
        if (font && (font.hex || font.bold)) {
          const decoded = XLSX.utils.decode_cell(ref);
          map[`${decoded.r},${decoded.c}`] = font;
        }
      }
      result[sheetName] = map;
    });
  } catch {
    // Graceful fallback
  }
  return result;
}

function extractCellFillTint(cell, themeScheme) {
  const style = cell?.s;
  if (!style) return null;

  const fill = style.fill || style;
  if (fill.patternType === 'none') return null;

  const fgHex = resolveColorObj(fill.fgColor, themeScheme, null);
  if (fgHex) return adaptFillToSubtleNocTint(fgHex);

  const bgHex = resolveColorObj(fill.bgColor, themeScheme, null);
  if (bgHex && bgHex !== '#FFFFFF') return adaptFillToSubtleNocTint(bgHex);

  return null;
}

export function parseStyledWorkbook(XLSX, arrayBuffer) {
  const workbook = XLSX.read(arrayBuffer, {
    type: 'array',
    cellDates: true,
    cellStyles: true,
  });

  const themeScheme = workbook.Themes?.themeElements?.clrScheme || null;
  const sheetNames = workbook.SheetNames || [];

  // Extract real font colors & bold from BIFF8 (.xls) or OOXML (.xlsx)
  const biff8Fonts = extractBiff8FontMap(XLSX, arrayBuffer);
  const ooxmlFonts =
    Object.keys(biff8Fonts).length === 0
      ? extractOoxmlFontMap(XLSX, arrayBuffer, sheetNames, themeScheme)
      : {};

  const sheetsData = {};

  for (const name of sheetNames) {
    const ws = workbook.Sheets[name];
    const fontMap = biff8Fonts[name] || ooxmlFonts[name] || {};

    if (!ws || !ws['!ref']) {
      sheetsData[name] = { rows: [], colCount: 0 };
      continue;
    }

    const range = XLSX.utils.decode_range(ws['!ref']);
    const safeRows = Math.min(range.e.r - range.s.r + 1, 1500);
    const safeCols = Math.min(range.e.c - range.s.c + 1, 80);

    const rawRows = [];
    let lastMeaningfulRow = -1;
    let maxMeaningfulCol = 0;

    for (let r = 0; r < safeRows; r++) {
      const absRow = range.s.r + r;
      const rowCells = [];
      let rowHasContent = false;

      for (let c = 0; c < safeCols; c++) {
        const absCol = range.s.c + c;
        const addr = XLSX.utils.encode_cell({ r: absRow, c: absCol });
        const cell = ws[addr];

        const text = cell
          ? cell.w !== undefined
            ? String(cell.w)
            : cell.v !== undefined && cell.v !== null
              ? String(cell.v)
              : ''
          : '';

        const fontInfo = fontMap[`${absRow},${absCol}`];
        const rawFontHex =
          resolveColorObj(cell?.s?.font?.color, themeScheme, null) || fontInfo?.hex || null;
        const textColor = adaptFontColorForDarkNoc(rawFontHex);
        const bold = Boolean(cell?.s?.font?.bold || fontInfo?.bold);
        const fillTint = extractCellFillTint(cell, themeScheme);

        if (text.trim() !== '' || fillTint) {
          rowHasContent = true;
          if (c + 1 > maxMeaningfulCol) maxMeaningfulCol = c + 1;
        }

        rowCells.push({ text, textColor, bold, fillTint });
      }

      rawRows.push(rowCells);
      if (rowHasContent) lastMeaningfulRow = r;
    }

    if (lastMeaningfulRow < 0) {
      sheetsData[name] = { rows: [], colCount: 0 };
    } else {
      const colCount = Math.max(maxMeaningfulCol, 1);
      const rows = rawRows.slice(0, lastMeaningfulRow + 1).map((row) => row.slice(0, colCount));
      sheetsData[name] = { rows, colCount };
    }
  }

  return { sheetNames, sheetsData };
}
