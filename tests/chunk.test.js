import { describe, expect, it } from "bun:test";

import { chunkPhrases, findNextHardBoundary, isClauseBreak } from "../src/core/chunk.js";
import { isSentenceEnd, tokenizeText } from "../src/core/tokenize.js";

// Made-up words. Every 7th word ends in a comma; "stopEvery" adds a period,
// and 0 means the text is one paragraph with no sentence end at all.
function makeText(count, stopEvery) {
  var words = [];
  for (var i = 1; i <= count; i++) {
    var mark = stopEvery && i % stopEvery === 0 ? "." : (i % 7 === 0 ? "," : "");
    words.push("word" + mark);
  }
  return words.join(" ");
}

// The chunker rules, with the boundary looked up afresh for every chunk.
function referenceChunks(doc) {
  var chunks = [];
  var i = 0;
  while (i < doc.words.length) {
    var cap = findNextHardBoundary(doc, i) - i + 1 === 6 ? 3 : 5;
    var end = i;
    for (var k = i; k < doc.words.length; k++) {
      end = k;
      var len = k - i + 1;
      if (doc.paragraphEndIndices.has(k) || isSentenceEnd(doc.words[k])) break;
      if (isClauseBreak(doc.words[k]) && len >= 2) break;
      if (len >= cap) break;
    }
    chunks.push({ start: i, end: end });
    i = end + 1;
  }
  return chunks;
}

function countBoundaryChecks(doc) {
  var ends = doc.paragraphEndIndices;
  var counter = { checks: 0 };
  doc.paragraphEndIndices = {
    has: function (k) {
      counter.checks++;
      return ends.has(k);
    }
  };
  chunkPhrases(doc);
  return counter.checks;
}

describe("chunkPhrases", function () {
  it("checks each word a fixed number of times, however long the sentence", function () {
    [1000, 10000, 100000].forEach(function (count) {
      [0, 15].forEach(function (stopEvery) {
        var doc = tokenizeText(makeText(count, stopEvery));
        // Once while looking for the boundary, once while building a chunk.
        expect(countBoundaryChecks(doc)).toBeLessThanOrEqual(2 * count);
      });
    });
  });

  it("gives the same chunks as looking the boundary up every time", function () {
    var tails = ["", "", "", "", ",", ";", ":", ".", "?", "!", ".\"", "\n\n"];
    var seed = 1;
    function next(limit) {
      seed = (seed * 48271) % 2147483647;
      return seed % limit;
    }
    for (var run = 0; run < 300; run++) {
      var parts = [];
      var length = next(60);
      for (var i = 0; i < length; i++) parts.push("w" + tails[next(tails.length)]);
      var doc = tokenizeText(parts.join(" "));
      expect(chunkPhrases(doc)).toEqual(referenceChunks(doc));
    }
  });
});
