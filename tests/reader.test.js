import { describe, expect, it } from "bun:test";

import { mount } from "../src/ui/reader.js";

// Just enough DOM for mount(): no layout, only the tree and its listeners.
function makeElement(tag) {
  var text = "";
  var el = {
    tagName: tag,
    children: [],
    listeners: {},
    dataset: {},
    style: {},
    hidden: false,
    className: "",
    classList: { add: function () {}, remove: function () {}, toggle: function () {} },
    setAttribute: function () {},
    blur: function () {},
    scrollTo: function () {},
    scrollTop: 0,
    getBoundingClientRect: function () { return { top: 0, bottom: 0, height: 0 }; },
    appendChild: function (child) { el.children.push(child); return child; },
    addEventListener: function (type, fn) { (el.listeners[type] = el.listeners[type] || []).push(fn); },
    fire: function (type, event) { (el.listeners[type] || []).forEach(function (fn) { fn(event); }); }
  };
  Object.defineProperty(el, "textContent", {
    get: function () { return text; },
    set: function (value) { text = String(value); el.children = []; }
  });
  return el;
}

function makeContainer() {
  var byId = {};
  function get(id) {
    return byId[id] || (byId[id] = makeElement("div"));
  }
  function buttons(key, values) {
    var list = values.map(function (v) {
      var b = makeElement("button");
      b.dataset[key] = v;
      return b;
    });
    return function () { return list; };
  }
  get("modeSwitch").querySelectorAll = buttons("mode", ["rsvp", "chunk", "pacer"]);
  get("chunkSwitch").querySelectorAll = buttons("chunk", ["1", "2", "3"]);
  return {
    get: get,
    element: { set innerHTML(v) {}, querySelector: function (sel) { return get(sel.slice(1)); } }
  };
}

async function mountReader(mode, text) {
  var spans = [];
  globalThis.document = {
    createElement: function (tag) {
      var el = makeElement(tag);
      if (tag === "span") spans.push(el);
      return el;
    },
    createTextNode: function () { return makeElement("#text"); }
  };
  var container = makeContainer();
  var handle = await mount(container.element, {
    storage: { get: function (key) { return key === "sr_mode" ? mode : null; }, set: function () {} },
    keyEventTarget: makeElement("document"),
    initialText: { text: text }
  });
  function press(name) {
    container.get("modeSwitch").querySelectorAll().forEach(function (b) {
      if (b.dataset.mode === name) b.fire("click", {});
    });
  }
  return { container: container, handle: handle, spans: spans, press: press };
}

var TEXT = "One two three four five. Six seven eight.\n\nNine ten.";

describe("Pacer word spans", function () {
  it("are not built until Pacer mode is shown", async function () {
    var r = await mountReader("rsvp", TEXT);
    r.press("chunk");
    r.press("rsvp");
    expect(r.spans.length).toBe(0);
    r.press("pacer");
    expect(r.spans.length).toBe(10);
    r.press("rsvp");
    r.press("pacer");
    expect(r.spans.length).toBe(10);
  });

  it("are built at once when Pacer is the saved mode", async function () {
    var r = await mountReader("pacer", TEXT);
    expect(r.spans.length).toBe(10);
  });

  it("share one click listener that jumps to the clicked word", async function () {
    var r = await mountReader("pacer", TEXT);
    var pacerText = r.container.get("pacerText");
    expect(r.spans.every(function (s) { return !s.listeners.click; })).toBe(true);
    expect(pacerText.listeners.click.length).toBe(1);
    pacerText.fire("click", { target: r.spans[6] });
    expect(r.container.get("wordReadout").textContent).toBe("Word 7 / 10");
    pacerText.fire("click", { target: pacerText });
    expect(r.container.get("wordReadout").textContent).toBe("Word 7 / 10");
  });

  it("are dropped when new text loads outside Pacer mode", async function () {
    var r = await mountReader("pacer", TEXT);
    r.press("rsvp");
    r.handle.loadText("Other words here.");
    expect(r.container.get("pacerText").children.length).toBe(0);
    r.press("pacer");
    expect(r.spans.length).toBe(13);
  });

  it("are not needed to jump to a word from outside the reader", async function () {
    var r = await mountReader("rsvp", TEXT);
    r.handle.jumpToIndex(3);
    expect(r.container.get("wordReadout").textContent).toBe("Word 4 / 10");
    expect(r.spans.length).toBe(0);
  });
});

describe("Pacer text after a finished session", function () {
  it("is built when switching to Pacer, though nothing renders", async function () {
    var realSetTimeout = globalThis.setTimeout;
    var queue = [];
    globalThis.setTimeout = function (fn) { return queue.push(fn); };
    try {
      var r = await mountReader("rsvp", "One two three.");
      r.container.get("btnPlay").fire("click", {});
      while (queue.length) queue.shift()();
      expect(r.container.get("endCard").hidden).toBe(false);
      r.press("pacer");
      expect(r.spans.length).toBe(3);
    } finally {
      globalThis.setTimeout = realSetTimeout;
    }
  });
});
