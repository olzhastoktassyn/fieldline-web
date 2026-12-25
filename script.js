// The page: a form for finding causes, and a field notebook kept in this browser.
import { Triage } from "./js/triage.js";

const STORE = "fieldline-notes";
const SPREADS = ["a few plants", "some patches", "most of the field", "not sure"];
const $ = (id) => document.getElementById(id);

class Page {
  constructor() {
    this.notes = Page.load();
  }

  static load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  keep() {
    try {
      localStorage.setItem(STORE, JSON.stringify(this.notes));
    } catch {
      // Without storage, notes last until the page is closed.
    }
    this.showNotes();
  }

  /** Check a note without saving it. */
  checkNote(args) {
    const crop = Triage.crop(args.crop);
    const symptoms = String(args.symptoms || "").trim();
    if (!crop) {
      return {ok: false, reason: `Choose one of these crops: ${Triage.crops().join(", ")}.`};
    }
    if (!symptoms) {
      return {ok: false, reason: "Describe what you see on the plants."};
    }
    if (this.notes.length >= 100) {
      return {ok: false, reason: "The notebook is full. Delete a note first."};
    }
    const spread = SPREADS.includes(args.spread) ? args.spread : "not sure";
    return {ok: true, note: {crop, symptoms: symptoms.slice(0, 300), spread}};
  }

  saveNote(args) {
    const check = this.checkNote(args);
    if (!check.ok) {
      return check;
    }
    const note = {...check.note, date: new Date().toISOString().slice(0, 10)};
    this.notes.unshift(note);
    this.keep();
    return {ok: true, note, notesInNotebook: this.notes.length};
  }

  removeNote(index) {
    this.notes.splice(index, 1);
    this.keep();
  }

  showNotes() {
    const items = this.notes.map((note, index) => {
      const item = document.createElement("li");
      const text = document.createElement("span");
      text.textContent = `${note.date} · ${note.crop} · ${note.symptoms} (${note.spread})`;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "plain";
      button.textContent = "Delete";
      button.setAttribute("aria-label", `Delete note about ${note.crop}`);
      button.addEventListener("click", () => this.removeNote(index));
      item.append(text, button);
      return item;
    });
    $("notes").replaceChildren(...items);
    $("no-notes").hidden = items.length > 0;
  }

  showResult(result) {
    const box = $("result");
    box.className = result.emergency ? "result emergency" : "result";
    if (!result.ok) {
      const text = document.createElement("p");
      text.textContent = result.reason;
      box.replaceChildren(text);
      return;
    }
    const cards = result.matches.map((match) => {
      const card = document.createElement("article");
      const title = document.createElement("h3");
      title.textContent = `Possible: ${match.possibleCause}`;
      const list = document.createElement("dl");
      for (const [label, value] of [["Check in the field", match.fieldCheck], ["Next step", match.nextStep], ["Matched on", match.matchedWords.join(", ")]]) {
        const term = document.createElement("dt");
        term.textContent = label;
        const text = document.createElement("dd");
        text.textContent = value;
        list.append(term, text);
      }
      card.append(title, list);
      return card;
    });
    const notice = document.createElement("p");
    notice.className = "muted";
    notice.textContent = `${result.notice} ${result.reviewStatus}`;
    box.replaceChildren(...cards, notice);
  }

  formValues() {
    return {crop: $("crop").value, symptoms: $("symptoms").value, spread: $("spread").value};
  }

  start() {
    const option = (value) => {
      const item = document.createElement("option");
      item.value = value;
      item.textContent = value;
      return item;
    };
    $("crop").replaceChildren(...Triage.crops().map(option));
    $("spread").replaceChildren(...SPREADS.map(option));
    $("finder").addEventListener("submit", (event) => {
      event.preventDefault();
      const {crop, symptoms} = this.formValues();
      this.showResult(Triage.find(crop, symptoms));
    });
    $("save").addEventListener("click", () => {
      const saved = this.saveNote(this.formValues());
      $("note-status").textContent = saved.ok ? "Note saved in this browser." : saved.reason;
    });
    this.showNotes();
  }
}

export class App {
  static SPREADS = SPREADS;
  static page = new Page();
}

App.page.start();
