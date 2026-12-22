// GENERATED from data/tariffs.json and data/benchmarks.json by scripts/gen_web_data.py - do not edit by hand
export const TARIFFS = {
  "version": "2026-07-01",
  "retrieved": "2026-12-22",
  "comparison_note_key": "plan.catalog_note",
  "currency": "ILS",
  "vat_included": true,
  "notes": "Rates include 18% VAT. Supplier discounts apply to the energy component; modeled regulated fixed service fees stay unchanged. Pazgas adds an estimated 2.90 NIS monthly including VAT, cross-checked in two supplier-terms summaries; confirm on the quote. Yellow wallet credit is not a bill discount and is not ranked. Partner’s flat plan uses year-one pricing (5%; published years two and three: 6%, 7%). Older Cellcom 18% family terms are available only as the selected current plan, not a switching offer. Bezeq day/night holiday exclusions cover civil dates 2025–2027. This is a dated set of sourced residential offers, not a complete market listing or a binding quote.",
  "sources": [
    {
      "name": "Electricity Authority tariff book, July 2026 (household energy and fixed charges)",
      "url": "https://www.gov.il/BlobFolder/generalpage/tarriffbook/he/sefer_tariff_07_2026.pdf",
      "verified": "2026-12-22"
    },
    {
      "name": "chashmali.com tariff verification (cross-checked against the tariff book)",
      "url": "https://chashmali.com/electricity-tariff/",
      "verified": "2026-08-06"
    },
    {
      "name": "shtipser.com tariff page (cross-checked against IEC tariff page)",
      "url": "https://shtipser.com/tariff/",
      "verified": "2026-08-01"
    },
    {
      "name": "Taoz peak/off-peak hours, EA decision 63609 (schedule 5.1-1)",
      "url": "https://kolhabait.com/chashmal/taoz",
      "verified": "2026-10-01"
    },
    {
      "name": "Bezeq July 2026 schedule (cross-check of household 53.83 agorot before VAT)",
      "url": "https://www.bezeq.co.il/media/PDF/energy/tarifim.pdf",
      "verified": "2026-12-22"
    },
    {
      "url": "https://www.hebcal.com/hebcal?v=1&cfg=json&maj=on&i=on&year=2026",
      "description": "Hebcal API - Israel yom-tov dates for 2026; paired with the 2027 source below",
      "retrieved": "2026-11-02",
      "verified": "2026-11-03"
    },
    {
      "url": "https://www.hebcal.com/hebcal?v=1&cfg=json&maj=on&i=on&year=2027",
      "description": "Hebcal API - Israel yom-tov dates for 2027; all 8 dates cross-checked against the stored holiday list",
      "verified": "2026-11-03"
    },
    {
      "name": "Bezeq Energy offers",
      "url": "https://www.bezeq.co.il/benergy/",
      "verified": "2026-12-22"
    },
    {
      "name": "Bezeq Energy smart-meter terms (named holiday exclusions)",
      "url": "https://www.bezeq.co.il/media/PDF/electricity_agreement_smart_meter.pdf",
      "verified": "2026-12-22",
      "description": "The terms exclude named holidays and holiday eves but do not specify an overnight split. The model conservatively excludes both intervals on those dates and the after-midnight tails of windows opened on those dates."
    },
    {
      "name": "Cellcom Energy offers",
      "url": "https://cellcom.co.il/production/Private/1/energy3/",
      "verified": "2026-12-22"
    },
    {
      "name": "Cellcom legacy weekday family agreement (18%)",
      "url": "https://contentepi.cellcom.co.il/globalassets/pdf/7/-/------_18289-a9et.pdf",
      "verified": "2026-12-22"
    },
    {
      "name": "Partner Power offers (5/6/7% by signup year)",
      "url": "https://www.partner.co.il/n/partnerpower/lobby",
      "verified": "2026-12-22"
    },
    {
      "name": "HOT Energy November 2026 offers",
      "url": "https://www.hot.net.il/media/ehdhftdj/taknon-hot-energy-nov-2026.pdf",
      "verified": "2026-12-22"
    },
    {
      "name": "Super Power (formerly Electra Power) offers",
      "url": "https://super-power.co.il/",
      "verified": "2026-12-22"
    },
    {
      "name": "Pazgas electricity offers (6% bill discount; Yellow wallet not ranked)",
      "url": "https://www.pazgas.co.il/he/electricity/",
      "verified": "2026-12-22"
    },
    {
      "name": "Pazgas fee, Supermarker terms summary",
      "url": "https://www.supermarker.themarker.com/bills/electricity/pazgas",
      "verified": "2026-12-22"
    },
    {
      "name": "Pazgas fee, EasySwitch cross-check",
      "url": "https://easyswitch.co.il/suppliers/pazgas-electricity/",
      "verified": "2026-12-22"
    },
    {
      "name": "Amisragas electricity offers",
      "url": "https://www.amisragas.co.il/amisragas-energy-electricity/",
      "verified": "2026-12-22"
    },
    {
      "name": "Hebcal Israel holiday dates (2025)",
      "url": "https://www.hebcal.com/hebcal?v=1&cfg=json&maj=on&i=on&year=2025",
      "verified": "2026-12-22"
    },
    {
      "name": "Hebcal Independence Day (2025)",
      "url": "https://www.hebcal.com/holidays/yom-haatzmaut-2025",
      "verified": "2026-12-22"
    },
    {
      "name": "Hebcal Independence Day (2026)",
      "url": "https://www.hebcal.com/holidays/yom-haatzmaut-2026",
      "verified": "2026-12-22"
    },
    {
      "name": "Hebcal Independence Day (2027)",
      "url": "https://www.hebcal.com/holidays/yom-haatzmaut-2027",
      "verified": "2026-12-22"
    },
    {
      "name": "Amisragas customer agreement (6% base; gas customers may choose 7%)",
      "url": "https://www.amisragas.co.il/wp-content/uploads/2025/07/%D7%94%D7%A1%D7%9B%D7%9D-%D7%A6%D7%A8%D7%9B%D7%9F-%D7%90%D7%9E%D7%99%D7%A9%D7%A8%D7%90%D7%92%D7%96-%D7%91%D7%96%D7%90-5.2025.pdf",
      "verified": "2026-12-22"
    }
  ],
  "regulated": {
    "flat_rate_per_kwh": 0.6352,
    "flat_rate_per_kwh_pre_vat": 0.5383,
    "effective_from": "2026-07-01",
    "next_update_expected": "2027-01-01",
    "fixed_fees_monthly_pre_vat": {
      "single_phase": {
        "distribution": 9.97,
        "supply": 15.6,
        "total": 25.57
      },
      "three_phase": {
        "total": 27.09
      }
    }
  },
  "taoz": {
    "requires_smart_meter": true,
    "voluntary_below_annual_kwh": 40000,
    "holidays": [
      "2026-04-02",
      "2026-04-08",
      "2026-05-22",
      "2026-09-12",
      "2026-09-13",
      "2026-09-21",
      "2026-09-26",
      "2026-10-03",
      "2027-04-22",
      "2027-04-28",
      "2027-06-11",
      "2027-10-02",
      "2027-10-03",
      "2027-10-11",
      "2027-10-16",
      "2027-10-23"
    ],
    "seasons": {
      "summer": {
        "months": [
          6,
          7,
          8,
          9
        ],
        "peak": {
          "days": "sun-thu",
          "start": "17:00",
          "end": "23:00"
        },
        "rates": {
          "peak": 1.7223,
          "off_peak": 0.5042
        }
      },
      "winter": {
        "months": [
          12,
          1,
          2
        ],
        "peak": {
          "days": "all",
          "start": "17:00",
          "end": "22:00"
        },
        "rates": {
          "peak": 1.147,
          "off_peak": 0.4663
        }
      },
      "transition": {
        "months": [
          3,
          4,
          5,
          10,
          11
        ],
        "peak": {
          "days": "sun-thu",
          "start": "17:00",
          "end": "22:00"
        },
        "rates": {
          "peak": 0.4958,
          "off_peak": 0.4578
        }
      }
    },
    "fixed_fee_monthly_pre_vat": {
      "distribution": 32.1,
      "supply": 15.53,
      "total": 47.63
    },
    "holiday_eves": [
      "2026-04-01",
      "2026-04-07",
      "2026-05-21",
      "2026-09-11",
      "2026-09-20",
      "2026-09-25",
      "2026-10-02",
      "2027-04-21",
      "2027-04-27",
      "2027-06-10",
      "2027-10-01",
      "2027-10-10",
      "2027-10-15",
      "2027-10-22"
    ]
  },
  "supplier_holiday_calendars": {
    "bezeq": [
      "2025-04-12",
      "2025-04-13",
      "2025-04-18",
      "2025-04-19",
      "2025-04-30",
      "2025-05-01",
      "2025-06-01",
      "2025-06-02",
      "2025-09-22",
      "2025-09-23",
      "2025-09-24",
      "2025-10-01",
      "2025-10-02",
      "2025-10-06",
      "2025-10-07",
      "2025-10-13",
      "2025-10-14",
      "2026-04-01",
      "2026-04-02",
      "2026-04-07",
      "2026-04-08",
      "2026-04-21",
      "2026-04-22",
      "2026-05-21",
      "2026-05-22",
      "2026-09-11",
      "2026-09-12",
      "2026-09-13",
      "2026-09-20",
      "2026-09-21",
      "2026-09-25",
      "2026-09-26",
      "2026-10-02",
      "2026-10-03",
      "2027-04-21",
      "2027-04-22",
      "2027-04-27",
      "2027-04-28",
      "2027-05-11",
      "2027-05-12",
      "2027-06-10",
      "2027-06-11",
      "2027-10-01",
      "2027-10-02",
      "2027-10-03",
      "2027-10-10",
      "2027-10-11",
      "2027-10-15",
      "2027-10-16",
      "2027-10-22",
      "2027-10-23"
    ]
  },
  "supplier_plans": [
    {
      "supplier": "ELECTRA POWER",
      "plan": "Power",
      "discount": 0.065,
      "window": null,
      "meter": "any",
      "eligibility": "כל סוגי המונים",
      "source": "https://super-power.co.il/",
      "verified": "2026-12-22",
      "signup_url": "https://super-power.co.il/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "אמישראגז חשמל",
      "plan": "אמישראגז חשמל",
      "discount": 0.07,
      "window": null,
      "meter": "any",
      "eligibility": "7% ללקוחות גז זכאים הבוחרים בהנחת חשמל במקום הטבת גז",
      "source": "https://www.amisragas.co.il/amisragas-energy-electricity/",
      "verified": "2026-12-22",
      "requires_gas_customer": true,
      "requires_hot_customer": false,
      "signup_url": "https://www.amisragas.co.il/amisragas-energy-electricity/",
      "signup_verified": "2026-12-22",
      "terms_source": "https://www.amisragas.co.il/wp-content/uploads/2025/07/%D7%94%D7%A1%D7%9B%D7%9D-%D7%A6%D7%A8%D7%9B%D7%9F-%D7%90%D7%9E%D7%99%D7%A9%D7%A8%D7%90%D7%92%D7%96-%D7%91%D7%96%D7%90-5.2025.pdf"
    },
    {
      "supplier": "אמישראגז חשמל",
      "plan": "הנחה קבועה בסיסית",
      "discount": 0.06,
      "window": null,
      "meter": "any",
      "eligibility": "כל סוגי המונים",
      "source": "https://www.amisragas.co.il/wp-content/uploads/2025/07/%D7%94%D7%A1%D7%9B%D7%9D-%D7%A6%D7%A8%D7%9B%D7%9F-%D7%90%D7%9E%D7%99%D7%A9%D7%A8%D7%90%D7%92%D7%96-%D7%91%D7%96%D7%90-5.2025.pdf",
      "verified": "2026-12-22",
      "requires_hot_customer": false,
      "signup_url": "https://www.amisragas.co.il/amisragas-energy-electricity/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "בזק energy",
      "plan": "חוסכים חכם 24/7",
      "discount": 0.06,
      "window": null,
      "meter": "any",
      "eligibility": "כל סוגי המונים",
      "source": "https://www.bezeq.co.il/benergy/",
      "verified": "2026-12-22",
      "signup_url": "https://www.bezeq.co.il/benergy/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "HOT energy",
      "plan": "חוסכים קבוע",
      "discount": 0.06,
      "window": null,
      "meter": "any",
      "eligibility": "ללקוחות HOT או NEXT TV",
      "source": "https://www.hot.net.il/media/ehdhftdj/taknon-hot-energy-nov-2026.pdf",
      "verified": "2026-12-22",
      "requires_gas_customer": false,
      "requires_hot_customer": true
    },
    {
      "supplier": "HOT energy",
      "plan": "חוסכים 24/7",
      "discount": 0.05,
      "window": null,
      "meter": "any",
      "eligibility": "כל סוגי המונים",
      "source": "https://www.hot.net.il/media/ehdhftdj/taknon-hot-energy-nov-2026.pdf",
      "verified": "2026-12-22"
    },
    {
      "supplier": "פזגז",
      "plan": "חוסכים קבוע",
      "discount": 0.06,
      "window": null,
      "meter": "any",
      "eligibility": "כל סוגי המונים; דמי תפעול חודשיים משוערים: 2.90 ₪ כולל מע״מ",
      "source": "https://www.pazgas.co.il/he/electricity/",
      "verified": "2026-12-22",
      "signup_url": "https://www.pazgas.co.il/he/electricity/",
      "signup_verified": "2026-12-22",
      "extra_fee_monthly_incl_vat": 2.9,
      "fee_sources": [
        "https://www.supermarker.themarker.com/bills/electricity/pazgas",
        "https://easyswitch.co.il/suppliers/pazgas-electricity/"
      ]
    },
    {
      "supplier": "Partner Power",
      "plan": "הנחה קבועה",
      "discount": 0.05,
      "window": null,
      "meter": "any",
      "eligibility": "כל סוגי המונים; החישוב לפי שנה ראשונה: 5%, שנה שנייה: 6%, שנה שלישית: 7%",
      "source": "https://www.partner.co.il/n/partnerpower/lobby",
      "verified": "2026-12-22",
      "signup_url": "https://www.partner.co.il/n/partnerpower/lobby",
      "signup_verified": "2026-12-22",
      "published_discount_by_year": [
        0.05,
        0.06,
        0.07
      ]
    },
    {
      "supplier": "סלקום אנרג׳י",
      "plan": "חסכון משתלם",
      "discount": 0.075,
      "window": {
        "days": "sun-thu",
        "start": "00:00",
        "end": "00:00"
      },
      "meter": "any",
      "eligibility": "ימים ראשון-חמישי בלבד",
      "source": "https://cellcom.co.il/production/Private/1/energy3/",
      "verified": "2026-12-22",
      "signup_url": "https://cellcom.co.il/production/Private/1/energy3/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "ELECTRA POWER",
      "plan": "מסלול יום",
      "discount": 0.21,
      "window": {
        "days": "sun-thu",
        "start": "07:00",
        "end": "17:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://super-power.co.il/",
      "verified": "2026-12-22",
      "signup_url": "https://super-power.co.il/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "סלקום אנרג׳י",
      "plan": "חסכון ביום",
      "discount": 0.2,
      "window": {
        "days": "sun-thu",
        "start": "07:00",
        "end": "17:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://cellcom.co.il/production/Private/1/energy3/",
      "verified": "2026-12-22",
      "signup_url": "https://cellcom.co.il/production/Private/1/energy3/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "בזק energy",
      "plan": "חוסכים חכם ביום",
      "discount": 0.15,
      "window": {
        "days": "sun-thu",
        "start": "07:00",
        "end": "17:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם; ללא ימי חג וערבי חג",
      "source": "https://www.bezeq.co.il/benergy/",
      "verified": "2026-12-22",
      "signup_url": "https://www.bezeq.co.il/benergy/",
      "signup_verified": "2026-12-22",
      "holiday_calendar": "bezeq",
      "terms_source": "https://www.bezeq.co.il/media/PDF/electricity_agreement_smart_meter.pdf"
    },
    {
      "supplier": "HOT energy",
      "plan": "חוסכים ביום",
      "discount": 0.15,
      "window": {
        "days": "sun-thu",
        "start": "07:00",
        "end": "17:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://www.hot.net.il/media/ehdhftdj/taknon-hot-energy-nov-2026.pdf",
      "verified": "2026-12-22"
    },
    {
      "supplier": "Partner Power",
      "plan": "עובדים מהבית",
      "discount": 0.15,
      "window": {
        "days": "sun-thu",
        "start": "07:00",
        "end": "17:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://www.partner.co.il/n/partnerpower/lobby",
      "verified": "2026-12-22",
      "signup_url": "https://www.partner.co.il/n/partnerpower/lobby",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "סלקום אנרג׳י",
      "plan": "חסכון למשפחות",
      "discount": 0.18,
      "window": {
        "days": "sun-thu",
        "start": "14:00",
        "end": "20:00"
      },
      "meter": "smart",
      "eligibility": "ללקוחות קיימים לפי תנאי החוזה בלבד; לא מוצג כהצטרפות חדשה",
      "source": "https://contentepi.cellcom.co.il/globalassets/pdf/7/-/------_18289-a9et.pdf",
      "verified": "2026-12-22",
      "current_only": true
    },
    {
      "supplier": "ELECTRA POWER",
      "plan": "10X10",
      "discount": 0.1,
      "window": {
        "days": "sun-thu",
        "start": "10:00",
        "end": "22:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://super-power.co.il/",
      "verified": "2026-12-22",
      "signup_url": "https://super-power.co.il/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "ELECTRA POWER",
      "plan": "לילה פלוס",
      "discount": 0.21,
      "window": {
        "days": "sun-thu",
        "start": "23:00",
        "end": "07:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://super-power.co.il/",
      "verified": "2026-12-22",
      "signup_url": "https://super-power.co.il/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "בזק energy",
      "plan": "חוסכים חכם בלילה",
      "discount": 0.2,
      "window": {
        "days": "sun-thu",
        "start": "23:00",
        "end": "07:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם; ללא ימי חג וערבי חג",
      "source": "https://www.bezeq.co.il/benergy/",
      "verified": "2026-12-22",
      "signup_url": "https://www.bezeq.co.il/benergy/",
      "signup_verified": "2026-12-22",
      "holiday_calendar": "bezeq",
      "terms_source": "https://www.bezeq.co.il/media/PDF/electricity_agreement_smart_meter.pdf"
    },
    {
      "supplier": "HOT energy",
      "plan": "חוסכים בלילה",
      "discount": 0.2,
      "window": {
        "days": "sun-thu",
        "start": "23:00",
        "end": "07:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://www.hot.net.il/media/ehdhftdj/taknon-hot-energy-nov-2026.pdf",
      "verified": "2026-12-22"
    },
    {
      "supplier": "Partner Power",
      "plan": "חיות לילה",
      "discount": 0.2,
      "window": {
        "days": "sun-thu",
        "start": "23:00",
        "end": "07:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://www.partner.co.il/n/partnerpower/lobby",
      "verified": "2026-12-22",
      "signup_url": "https://www.partner.co.il/n/partnerpower/lobby",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "סלקום אנרג׳י",
      "plan": "חסכון בלילה",
      "discount": 0.15,
      "window": {
        "days": "all",
        "start": "23:00",
        "end": "07:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://cellcom.co.il/production/Private/1/energy3/",
      "verified": "2026-12-22",
      "signup_url": "https://cellcom.co.il/production/Private/1/energy3/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "בזק energy",
      "plan": "חוסכים חכם בסופ״ש",
      "discount": 0.25,
      "window": {
        "days": "fri-sat",
        "start": "12:00",
        "end": "18:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://www.bezeq.co.il/benergy/",
      "verified": "2026-12-22",
      "signup_url": "https://www.bezeq.co.il/benergy/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "ELECTRA POWER",
      "plan": "חוסכים בסופ״ש",
      "discount": 0.26,
      "window": {
        "days": "fri-sat",
        "start": "12:00",
        "end": "18:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://super-power.co.il/",
      "verified": "2026-12-22",
      "signup_url": "https://super-power.co.il/",
      "signup_verified": "2026-12-22"
    },
    {
      "supplier": "סלקום אנרג׳י",
      "plan": "Family Plus",
      "discount": 0.12,
      "window": {
        "days": "all",
        "start": "14:00",
        "end": "20:00"
      },
      "meter": "smart",
      "eligibility": "מונה חכם",
      "source": "https://cellcom.co.il/production/Private/1/energy3/",
      "verified": "2026-12-22",
      "signup_url": "https://cellcom.co.il/production/Private/1/energy3/",
      "signup_verified": "2026-12-22"
    }
  ],
  "vat_rate": 0.18
};
export const BENCHMARKS = {
  "accessed": "2026-11-02",
  "note": "Typical-technology benchmark figures for efficiency context only. Never a verdict on a specific appliance.",
  "washer": {
    "typical_modern_kwh_per_cycle": 0.5,
    "israel_2021_kwh_per_cycle": 0.93,
    "israel_2024_kwh_per_cycle": 0.55,
    "unit_note": "Benchmark 0.5 kWh/cycle is consistent with the Israeli 2024 average 0.55 (ynet); the EC page gives the eco 40-60 label methodology (kWh per 100 cycles), it is not the source of the figure. Program and temperature change consumption materially",
    "sources": [
      {
        "label": "European Commission - washing machines energy label (consumption per 100 cycles, eco 40-60)",
        "url": "https://energy-efficient-products.ec.europa.eu/product-list/washing-machines_en"
      },
      {
        "label": "Israeli Ministry of Energy market study via ynet: 0.93 kWh/cycle (2021) vs 0.55 (2024), -41%",
        "url": "https://www.ynet.co.il/economy/article/h1tu9ogzgl"
      }
    ]
  },
  "ac": {
    "inverter_savings_min": 0.2,
    "inverter_savings_max": 0.4,
    "unit_note": "Range across studies for inverter vs on/off room AC: 11-38% (Istanbul field test), ~24% (Saudi Arabia 1989: measured single-speed unit vs simulated inverter), ~44% (Jeddah)",
    "sources": [
      {
        "label": "Istanbul Technical University field test: inverter saves 11-38%",
        "url": "https://research.itu.edu.tr/en/publications/an-experimental-investigation-of-energy-saving-potentials-for-roo/"
      },
      {
        "label": "KFUPM 1989 (ASHRAE Transactions): measured single-speed unit vs simulated inverter; inverter used 24% less energy",
        "url": "https://pure.kfupm.edu.sa/en/publications/an-assessment-of-inverter-driven-variable-speed-air-conditioners-/"
      },
      {
        "label": "Springer (Jeddah): inverter saves up to 44%",
        "url": "https://link.springer.com/article/10.1007/s41825-020-00033-y"
      }
    ]
  },
  "fridge": {
    "typical_modern_kwh_per_year": 181,
    "old_1990_kwh_per_year": 477,
    "unit_note": "EU average fridge-freezer, kWh/year; 2020 vs 1990",
    "sources": [
      {
        "label": "European Commission - fridges and freezers (181 kWh/a in 2020, 477 kWh/a in 1990)",
        "url": "https://energy-efficient-products.ec.europa.eu/product-list/fridges-and-freezers_en"
      },
      {
        "label": "Israeli Ministry of Energy market study via ynet: -29% fridge consumption 2021->2024, ~80 NIS/year",
        "url": "https://www.ynet.co.il/economy/article/h1tu9ogzgl"
      }
    ]
  }
};
