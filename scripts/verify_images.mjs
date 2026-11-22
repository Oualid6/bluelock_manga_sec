import { MOCK_CHAPTERS } from '../constants.ts';

console.log('=== VERIFYING CHAPTERS IN CONSTANTS ===');

const ch370 = MOCK_CHAPTERS.find(c => c.number === 370);
const ch371 = MOCK_CHAPTERS.find(c => c.number === 371);
const ch372 = MOCK_CHAPTERS.find(c => c.number === 372);
const ch369 = MOCK_CHAPTERS.find(c => c.number === 369);
const ch368 = MOCK_CHAPTERS.find(c => c.number === 368);
const ch367 = MOCK_CHAPTERS.find(c => c.number === 367);

if (!ch370) throw new Error('Chapter 370 missing!');
if (!ch371) throw new Error('Chapter 371 missing!');
if (!ch372) throw new Error('Chapter 372 missing!');
if (!ch369) throw new Error('Chapter 369 missing!');
if (!ch368) throw new Error('Chapter 368 missing!');
if (!ch367) throw new Error('Chapter 367 missing!');

console.log(`✅ Ch. 370 pages count: ${ch370.pages.length}`);
console.log(`✅ Ch. 371 pages count: ${ch371.pages.length} (Coming Soon)`);
console.log(`✅ Ch. 372 pages count: ${ch372.pages.length} (Coming Soon)`);
console.log(`✅ Ch. 369 pages count: ${ch369.pages.length}`);
console.log(`✅ Ch. 368 pages count: ${ch368.pages.length}`);
console.log(`✅ Ch. 367 pages count: ${ch367.pages.length}`);

// Test each Ch. 370 image URL
console.log('\n=== TESTING ALL CH. 370 IMAGES INDIVIDUALLY ===');
let failed370 = 0;
for (let i = 0; i < ch370.pages.length; i++) {
  const url = ch370.pages[i];
  try {
    const res = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } });
    const ctype = res.headers.get('content-type');
    const clen = res.headers.get('content-length');
    if (res.ok && ctype?.includes('image')) {
      console.log(`  Page ${i + 1}/${ch370.pages.length}: ✅ HTTP ${res.status} [${ctype}] (${clen} bytes) -> ${url}`);
    } else {
      console.error(`  Page ${i + 1}/${ch370.pages.length}: ❌ FAILED HTTP ${res.status} [${ctype}] -> ${url}`);
      failed370++;
    }
  } catch (e) {
    console.error(`  Page ${i + 1}: ❌ NETWORK ERROR ${e.message}`);
    failed370++;
  }
}

if (failed370 > 0) throw new Error(`${failed370} images failed in Chapter 370`);

// Spot check regression on Ch. 369, 368, 367 (first, middle, last)
console.log('\n=== REGRESSION TESTING (CH 369, 368, 367) ===');
for (const ch of [ch369, ch368, ch367]) {
  console.log(`Testing Chapter ${ch.number} (Total ${ch.pages.length} pages)...`);
  const indicesToCheck = [0, Math.floor(ch.pages.length / 2), ch.pages.length - 1];
  for (const idx of indicesToCheck) {
    const url = ch.pages[idx];
    const res = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (res.ok && res.headers.get('content-type')?.includes('image')) {
      console.log(`  Page ${idx + 1}: ✅ HTTP ${res.status} [${res.headers.get('content-type')}]`);
    } else {
      throw new Error(`Chapter ${ch.number} page ${idx + 1} failed: HTTP ${res.status}`);
    }
  }
}

console.log('\n🎉 ALL IMAGE CHECKS & REGRESSION TESTS PASSED!');
