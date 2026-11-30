import { MOCK_CHAPTERS } from '../constants.ts';

console.log('=== VERIFYING CHAPTERS IN CONSTANTS ===');

const ch370 = MOCK_CHAPTERS.find(c => c.number === 370);
const ch370b = MOCK_CHAPTERS.find(c => c.id === '370b' || c.displayNumber === '370B');
const ch372 = MOCK_CHAPTERS.find(c => c.number === 372);
const ch369 = MOCK_CHAPTERS.find(c => c.number === 369);
const ch368 = MOCK_CHAPTERS.find(c => c.number === 368);
const ch367 = MOCK_CHAPTERS.find(c => c.number === 367);

if (!ch370) throw new Error('Chapter 370 missing!');
if (!ch370b) throw new Error('Chapter 370B missing!');
if (!ch372) throw new Error('Chapter 372 missing!');
if (!ch369) throw new Error('Chapter 369 missing!');
if (!ch368) throw new Error('Chapter 368 missing!');
if (!ch367) throw new Error('Chapter 367 missing!');

console.log(`✅ Ch. 370 pages count: ${ch370.pages.length}`);
console.log(`✅ Ch. 370B (ID: ${ch370b.id}, Display: ${ch370b.displayNumber}) pages count: ${ch370b.pages.length}`);
console.log(`✅ Ch. 372 pages count: ${ch372.pages.length} (Coming Soon)`);
console.log(`✅ Ch. 369 pages count: ${ch369.pages.length}`);

// Test each Ch. 370B image URL
console.log('\n=== TESTING ALL CH. 370B IMAGES INDIVIDUALLY ===');
let failed370b = 0;
for (let i = 0; i < ch370b.pages.length; i++) {
  const url = ch370b.pages[i];
  try {
    const res = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } });
    const ctype = res.headers.get('content-type');
    const clen = res.headers.get('content-length');
    if (res.ok && ctype?.includes('image')) {
      console.log(`  Page ${i + 1}/${ch370b.pages.length}: ✅ HTTP ${res.status} [${ctype}] (${clen} bytes) -> ${url}`);
    } else {
      console.error(`  Page ${i + 1}/${ch370b.pages.length}: ❌ FAILED HTTP ${res.status} [${ctype}] -> ${url}`);
      failed370b++;
    }
  } catch (e) {
    console.error(`  Page ${i + 1}: ❌ NETWORK ERROR ${e.message}`);
    failed370b++;
  }
}

if (failed370b > 0) throw new Error(`${failed370b} images failed in Chapter 370B`);

console.log('\n🎉 ALL IMAGE CHECKS PASSED!');
