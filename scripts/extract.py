"""Extract static JSON from the official spreadsheets published by Finansdepartementet.

Inputs (downloaded by `make data-download`):
  data-raw/2027_gulbok_datagrunnlag.xlsx  - Gul bok 2027, every chapter/post
  data-raw/kap_3_nb_2027.xlsx             - Nasjonalbudsjettet 2027, numbers behind chapter 3 figures

Outputs:
  public/data/lineitems.json
  public/data/history.json
  public/data/future.json
"""
import json
import pathlib
import sys

import openpyxl

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW = ROOT / "data-raw"
OUT = ROOT / "public" / "data"


def clean(s):
    return s.strip() if isinstance(s, str) else s


def lineitems():
    wb = openpyxl.load_workbook(RAW / "2027_gulbok_datagrunnlag.xlsx", read_only=True, data_only=True)
    rows = list(wb["Data"].iter_rows(values_only=True))
    header = [clean(h) for h in rows[0]]
    items = []
    for r in rows[1:]:
        d = dict(zip(header, r))
        if not isinstance(d["kap_nr"], int):
            continue  # blank padding rows in the sheet
        items.append(
            {
                "dep": clean(d["gdep_navn"]),
                "omr": clean(d["omr_navn"]),
                "kap": d["kap_nr"],
                "post": d["post_nr"],
                "kapNavn": clean(d["kap_navn"]),
                "postNavn": clean(d["post_navn"]),
                "type": "utgift" if d["kap_nr"] < 3000 else "inntekt",
                "nok": d["beløp"] or 0,
            }
        )
    items.sort(key=lambda x: -x["nok"])
    return {"source": "gulbok", "unit": "NOK", "count": len(items), "items": items}


def sheet(wb, name):
    out = []
    for r in wb[name].iter_rows(values_only=True):
        r = [x for x in r if x is not None]
        if len(r) >= 2 and isinstance(r[0], int):
            out.append(r)
    return out


def history_and_future():
    wb = openpyxl.load_workbook(RAW / "kap_3_nb_2027.xlsx", read_only=True, data_only=True)
    # Fig 3-1: structural oil-corrected deficit, % of trend mainland GDP
    sobu_gdp = [{"year": y, "value": v} for y, v, *_ in sheet(wb, "Fig3-1")]
    # Fig 3-3: withdrawal as % of the fund, plus expected real return (4 % until 2017, 3 % from 2018)
    uttak = []
    for row in sheet(wb, "Fig3-3"):
        y = row[0]
        if y == 2027:  # last row is laid out as [year, expected return, estimate]
            uttak.append({"year": y, "value": row[2], "expectedReturn": row[1], "estimate": True})
        else:
            uttak.append({"year": y, "value": row[1], "expectedReturn": row[2], "estimate": False})
    # Fig 3-4: fund money as share of state budget expenditure
    share = [{"year": r[0], "value": r[1]} for r in sheet(wb, "Fig3-4")]
    # Fig 3-8: with and without Ukraine
    ukraine = [{"year": y, "other": a, "ukraine": b} for y, a, b in sheet(wb, "Fig3-8")]
    history = {
        "sobuShareOfGdp": {"source": "nbfig", "figure": "Figur 3.1", "unit": "% av trend-BNP Fastlands-Norge", "data": sobu_gdp},
        "withdrawalPct": {"source": "nbfig", "figure": "Figur 3.3", "unit": "% av SPU", "data": uttak},
        "fundShareOfSpending": {"source": "nbfig", "figure": "Figur 3.4", "unit": "% av statsbudsjettets utgifter", "data": share},
        "ukraine": {"source": "nbfig", "figure": "Figur 3.8", "unit": "% av trend-BNP Fastlands-Norge", "data": ukraine},
    }
    f39 = [
        {"year": y, "ltp": a, "demografi": b, "flerarige": c, "inntekter": d}
        for y, a, b, c, d in sheet(wb, "Fig3-9")
    ]
    f310 = [{"year": y, "value": v} for y, v in sheet(wb, "Fig3-10")]
    future = {
        "handlingsrom": {"source": "nbfig", "figure": "Figur 3.9", "unit": "mrd. 2027-kroner, akkumulert endring fra 2027", "data": f39},
        "inndekningsbehov": {"source": "nbfig", "figure": "Figur 3.10", "unit": "% av BNP Fastlands-Norge", "data": f310},
    }
    return history, future


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    li = lineitems()
    history, future = history_and_future()
    for name, obj in [("lineitems", li), ("history", history), ("future", future)]:
        p = OUT / f"{name}.json"
        p.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        print(f"wrote {p.relative_to(ROOT)}", file=sys.stderr)


if __name__ == "__main__":
    main()
