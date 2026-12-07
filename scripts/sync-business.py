"""Synchronize confirmed business facts and safe fallbacks in the static HTML."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONFIG = json.loads((ROOT / "data/business.json").read_text())
TARIFFS = json.loads((ROOT / "data/tariffs.json").read_text())
START_PRICES = {f'от {work["start"]} {TARIFFS["currency"]}'.casefold()
                for group in TARIFFS["categories"].values() for work in group["works"]}
WARRANTY = CONFIG["warranty"].rstrip(".") + "."
HOURS = CONFIG["schedule"] or "График уточняйте по телефону"
PRICE = "стоимость уточняется после диагностики"
ORIGIN = CONFIG["origin"]

def terms(text):
    if CONFIG["schedule"]:
        text = text.replace("График уточняйте по телефону", HOURS)
    text = re.sub(r"Ежедневно,?\s*(?:с\s*)?0?8[:.]00\s*(?:до|[–—-])\s*22[:.]00", HOURS, text, flags=re.I)
    text = re.sub(r"(?:от\s*)?\d+(?:\s*[–—-]\s*\d+)?\s*BYN\b",
                  lambda match: match.group() if match.group().casefold() in START_PRICES else "по согласованию",
                  text, flags=re.I)
    text = re.sub(r"(?:в течение|за|от)\s+(?:15|90|20\s*[–—-]\s*40)\s+минут", "в согласованное время", text, flags=re.I)
    text = re.sub(r"гаранти(?:я|ю) до 12 месяцев", "гарантия до 5 лет", text, flags=re.I)
    text = text.replace("Два телефона", "Телефон").replace("два телефона", "телефон")
    return text

def record(node, state, collapse):
    if isinstance(node, list):
        return [v for item in node if (v := record(item, state, collapse)) is not None]
    if isinstance(node, dict):
        if collapse and node.get("@type") in ("LocalBusiness", "ProfessionalService"):
            if state["business"]:
                return None
            state["business"] = True
            node = {**node, "@id": ORIGIN + "/#business", "name": CONFIG["name"],
                    "url": ORIGIN + "/", "telephone": CONFIG["phone"]}
        return {key: record(value, state, collapse) for key, value in node.items()
                if key not in {"openingHours", "openingHoursSpecification", "priceRange", "aggregateRating"}}
    return terms(node) if isinstance(node, str) else node

def form_markup(match):
    form = match.group()
    form = re.sub(r'\snovalidate(?=[\s>])', '', form)
    labels = {"name": "Ваше имя", "phone": "Телефон", "message": "Что случилось с техникой?", "text": "Текст отзыва"}
    def label(field):
        tag = field.group()
        attr = re.search(r'\bname="([^"]+)"', tag)
        if not attr or attr[1] not in labels or 'id=' in tag or 'aria-label=' in tag:
            return tag
        title = labels[attr[1]]
        if attr[1] == "phone":
            tag = re.sub(r'\saria-describedby="phone-hint"', '', tag)
        return f'<label class="form-field"><span>{title}</span>{tag}</label>'
    form = re.sub(r'<input\b[^>]*>|<textarea\b[^>]*>.*?</textarea>', label, form, flags=re.S)
    form = re.sub(r'(<button\b[^>]*type="submit".*?</button>)(\s*<div class="form-status".*?</div>\s*)(<label class="form-consent".*?</label>)', r'\3\n\1\2', form, flags=re.S)
    return form

def update(path):
    original = path.read_text()
    state = {"business": False}
    def schema(match):
        try:
            obj = json.loads(match[2])
        except ValueError:
            return match.group()
        updated = record(obj, state, path.name == "contacts.html")
        if updated == obj:
            return match.group()
        if updated is None:
            return ""
        return match[1] + json.dumps(updated, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + "</script>"
    text = re.sub(r'(<script\b[^>]*type="application/ld\+json"[^>]*>)(.*?)</script>', schema, original, flags=re.S)
    # Avoid altering testimonial quotations or script data when neutralizing current commercial terms.
    parts = re.split(r'(<script\b[^>]*>.*?</script>|<p class="review__text"[^>]*>.*?</p>)', text, flags=re.S)
    for i in range(0, len(parts), 2):
        chunk = terms(parts[i])
        chunk = re.sub(r'(href=")(?:\./)?index\.html(?=[#"])', r'\1/', chunk)
        if not CONFIG["schedule"]:
            chunk = re.sub(r'Пн[–—-]Пт\s+11:00[–—-]20:00\s*[·,]\s*Сб\s+12:00[–—-]20:00\s*[·,]\s*Вс\s+13:00[–—-]18:00', HOURS, chunk, flags=re.I)
        parts[i] = chunk
    text = "".join(parts)
    text = re.sub(r'<form\b[^>]*>.*?</form>', form_markup, text, flags=re.S) if not '<label class="form-field">' in text else text
    text = re.sub(r'(<p class="step__text">)Выдаём гарантийный талон до 5 лет[^<]+', lambda m:m[1]+WARRANTY, text)
    text = re.sub(r'(<p class="contacts__form-lead">)[^<]*(?:перезвон|вилк)[^<]*', r'\1Оставьте номер и кратко опишите неисправность. Возможность выезда и условия уточним при обращении.', text, flags=re.I)
    if path.name != "404.html" and 'data-service-guarantee' not in text and re.search(r'"@type"\s*:\s*"Service"', text):
        text = text.replace("</main>", f'<section class="section section--no-top" data-service-guarantee><div class="container"><p>{WARRANTY} <a href="guarantee.html">Условия гарантии</a></p></div></section>\n</main>', 1)
    if text != original:
        path.write_text(text)

if __name__ == "__main__":
    for name in sys.argv[1:] or sorted(p.name for p in ROOT.glob("*.html")):
        update(ROOT / name)
