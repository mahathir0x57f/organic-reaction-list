// Generated from data/reactions.sqlite by tools/build_db.py — do not edit.
window.REACTION_DB = {
  "sections": [
    {
      "zone": "১. মূল বিক্রিয়া পথ ও অ্যালকেন (Central Core Pathways & Alkanes)",
      "reactions": [
        {
          "label": "ক্যালসিয়াম কার্বাইড প্রস্তুতি",
          "reagents": [
            "CaO",
            "3C"
          ],
          "catalysts": [
            "2200°C"
          ],
          "products": [
            {
              "formula": "CaC2",
              "is_main": true
            },
            {
              "formula": "CO",
              "is_main": false
            }
          ]
        },
        {
          "label": "কার্বাইড থেকে ইথাইন",
          "reagents": [
            "CaC2",
            "2H2O"
          ],
          "catalysts": [
            "কক্ষ তাপমাত্রা"
          ],
          "products": [
            {
              "formula": "CH≡CH",
              "is_main": true
            },
            {
              "formula": "Ca(OH)2",
              "is_main": false
            }
          ]
        },
        {
          "label": "আংশিক হাইড্রোজেনেশন",
          "reagents": [
            "CH≡CH",
            "H2"
          ],
          "catalysts": [
            "Pd/BaSO4 (Lindlar's Catalyst)"
          ],
          "products": [
            {
              "formula": "CH2=CH2",
              "is_main": true
            }
          ]
        },
        {
          "label": "সাবাতিয়ের-সেন্ডারেন্স বিক্রিয়া",
          "reagents": [
            "CH2=CH2",
            "H2"
          ],
          "catalysts": [
            "Ni",
            "180°C–200°C"
          ],
          "products": [
            {
              "formula": "CH3CH3",
              "is_main": true
            }
          ]
        },
        {
          "label": "চাক্রিক পলিমারকরণ",
          "reagents": [
            "3CH≡CH"
          ],
          "catalysts": [
            "উত্তপ্ত Fe নল",
            "400°C–500°C"
          ],
          "products": [
            {
              "formula": "Benzene (C6H6)",
              "is_main": true
            }
          ]
        },
        {
          "label": "বেনজিনের হাইড্রোজেনেশন",
          "reagents": [
            "C6H6",
            "3H2"
          ],
          "catalysts": [
            "Ni",
            "200°C"
          ],
          "products": [
            {
              "formula": "Cyclohexane (C6H12)",
              "is_main": true
            }
          ]
        },
        {
          "label": "ক্র্যাকিং (তাপীয় বিয়োজন)",
          "reagents": [
            "CH3CH2CH2CH3"
          ],
          "catalysts": [
            "Cr2O3 + Al2O3",
            "500°C"
          ],
          "products": [
            {
              "formula": "CH2=CH2 + C2H6 (বা CH3CH=CH2 + CH4)",
              "is_main": true
            }
          ]
        },
        {
          "label": "ফিশার-ট্রপস পদ্ধতি",
          "reagents": [
            "(2n+1)H2",
            "nCO"
          ],
          "catalysts": [
            "Fe বা Co",
            "150°C–300°C"
          ],
          "products": [
            {
              "formula": "CnH2n+2",
              "is_main": true
            },
            {
              "formula": "nH2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "উর্টজ বিক্রিয়া (Wurtz)",
          "reagents": [
            "2R-X",
            "2Na"
          ],
          "catalysts": [
            "শুষ্ক ইথার"
          ],
          "products": [
            {
              "formula": "R-R",
              "is_main": true
            },
            {
              "formula": "2NaX",
              "is_main": false
            }
          ]
        },
        {
          "label": "উর্টজ বিক্রিয়া (বিউটেন)",
          "reagents": [
            "2CH3CH2Br",
            "2Na"
          ],
          "catalysts": [
            "শুষ্ক ইথার"
          ],
          "products": [
            {
              "formula": "CH3CH2CH2CH3",
              "is_main": true
            },
            {
              "formula": "2NaBr",
              "is_main": false
            }
          ]
        },
        {
          "label": "ফ্রাঙ্কল্যান্ড বিক্রিয়া",
          "reagents": [
            "2C2H5-X",
            "2Zn"
          ],
          "catalysts": [
            "শুষ্ক ইথার"
          ],
          "products": [
            {
              "formula": "(C2H5)2Zn",
              "is_main": true
            },
            {
              "formula": "ZnX2",
              "is_main": false
            }
          ]
        },
        {
          "label": "ডুমা / ডিকার্বক্সিলেশন বিক্রিয়া",
          "reagents": [
            "R-COONa",
            "NaOH"
          ],
          "catalysts": [
            "CaO",
            "Δ"
          ],
          "products": [
            {
              "formula": "R-H",
              "is_main": true
            },
            {
              "formula": "Na2CO3",
              "is_main": false
            }
          ]
        },
        {
          "label": "কোব তড়িৎ বিশ্লেষণ (অ্যালকেন)",
          "reagents": [
            "2R-COONa",
            "2H2O"
          ],
          "catalysts": [
            "তড়িৎ বিশ্লেষণ"
          ],
          "products": [
            {
              "formula": "R-R",
              "is_main": true
            },
            {
              "formula": "2CO2↑",
              "is_main": false
            },
            {
              "formula": "H2↑",
              "is_main": false
            },
            {
              "formula": "2NaOH",
              "is_main": false
            }
          ]
        }
      ]
    },
    {
      "zone": "২. অ্যালকিন ও অ্যালকাইন (Alkenes & Alkynes)",
      "reactions": [
        {
          "label": "ইথাইল হাইড্রোজেন সালফেট গঠন",
          "reagents": [
            "CH3CH2OH",
            "H2SO4"
          ],
          "catalysts": [
            "100°C–110°C"
          ],
          "products": [
            {
              "formula": "CH3CH2HSO4",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "অ্যালকোহলের নিরুদন",
          "reagents": [
            "CH3CH2HSO4"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "160°C–170°C"
          ],
          "products": [
            {
              "formula": "CH2=CH2",
              "is_main": true
            },
            {
              "formula": "H2SO4",
              "is_main": false
            }
          ]
        },
        {
          "label": "ডিহাইড্রোহ্যালোজিনেশন (সাইটজেফ)",
          "reagents": [
            "CH3CH2CH(Br)CH3",
            "KOH(alc)"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "CH3CH=CHCH3 (80%)",
              "is_main": true
            },
            {
              "formula": "CH3CH2CH=CH2 (20%)",
              "is_main": false
            }
          ]
        },
        {
          "label": "ইলেকট্রোফিলিক যুত বিক্রিয়া",
          "reagents": [
            "CH2=CH2",
            "HBr"
          ],
          "catalysts": [
            "–"
          ],
          "products": [
            {
              "formula": "CH3-CH2Br",
              "is_main": true
            }
          ]
        },
        {
          "label": "মার্কনিকভ নীতি",
          "reagents": [
            "CH3CH=CH2",
            "HBr"
          ],
          "catalysts": [
            "–"
          ],
          "products": [
            {
              "formula": "CH3CHBrCH3 (90%)",
              "is_main": true
            },
            {
              "formula": "CH3CH2CH2Br (10%)",
              "is_main": false
            }
          ]
        },
        {
          "label": "বিপরীত মার্কনিকভ / খারাসের নীতি",
          "reagents": [
            "CH3CH=CH2",
            "HBr"
          ],
          "catalysts": [
            "R2O2 বা H2O2"
          ],
          "products": [
            {
              "formula": "CH3CH2CH2Br (99.1%)",
              "is_main": true
            }
          ]
        },
        {
          "label": "ব্রোমিন দ্রবণ পরীক্ষা",
          "reagents": [
            "CH2=CH2",
            "Br2"
          ],
          "catalysts": [
            "CCl4"
          ],
          "products": [
            {
              "formula": "CH2Br-CH2Br (বর্ণহীন)",
              "is_main": true
            }
          ]
        },
        {
          "label": "ভিসিনাল ডাইহ্যালাইড → ইথাইন",
          "reagents": [
            "CH2Br-CH2Br",
            "2KOH(alc)"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "CH≡CH",
              "is_main": true
            },
            {
              "formula": "2KBr",
              "is_main": false
            },
            {
              "formula": "2H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "বেয়ার পরীক্ষা (অসম্পৃক্ততা)",
          "reagents": [
            "CH2=CH2",
            "H2O",
            "[O]"
          ],
          "catalysts": [
            "1% ক্ষারীয় KMnO4",
            "273K"
          ],
          "products": [
            {
              "formula": "CH2OH-CH2OH",
              "is_main": true
            }
          ]
        },
        {
          "label": "অ্যালকিন ওজোনীকরণ",
          "reagents": [
            "(CH3)2C=C(CH3)2",
            "O3"
          ],
          "catalysts": [
            "CHCl3",
            "Zn",
            "H2O",
            "Δ"
          ],
          "products": [
            {
              "formula": "2CH3COCH3",
              "is_main": true
            },
            {
              "formula": "ZnO",
              "is_main": false
            }
          ]
        },
        {
          "label": "অ্যালকাইন ওজোনোলাইসিস (বিজারণমূলক)",
          "reagents": [
            "CH≡CH",
            "O3"
          ],
          "catalysts": [
            "Zn",
            "H2O"
          ],
          "products": [
            {
              "formula": "OHC-CHO (গ্লাইঅক্সাল)",
              "is_main": true
            }
          ]
        },
        {
          "label": "কুচেরভ বিক্রিয়া (Kucherov's)",
          "reagents": [
            "R-C≡CH",
            "H2O"
          ],
          "catalysts": [
            "2% Hg2+",
            "20% H2SO4",
            "60°C–80°C"
          ],
          "products": [
            {
              "formula": "R-CO-CH3 (ইথাইনে CH3CHO)",
              "is_main": true
            }
          ]
        },
        {
          "label": "১-অ্যালকাইন পরীক্ষা (Cu)",
          "reagents": [
            "R-C≡CH",
            "[Cu(NH3)2]Cl"
          ],
          "catalysts": [
            "কক্ষ তাপমাত্রা"
          ],
          "products": [
            {
              "formula": "R-C≡CCu↓ (লাল অধঃক্ষেপ)",
              "is_main": true
            },
            {
              "formula": "NH4Cl",
              "is_main": false
            },
            {
              "formula": "NH3",
              "is_main": false
            }
          ]
        },
        {
          "label": "১-অ্যালকাইন পরীক্ষা (Ag)",
          "reagents": [
            "R-C≡CH",
            "[Ag(NH3)2]NO3"
          ],
          "catalysts": [
            "কক্ষ তাপমাত্রা"
          ],
          "products": [
            {
              "formula": "R-C≡CAg↓ (সাদা অধঃক্ষেপ)",
              "is_main": true
            },
            {
              "formula": "NH4NO3",
              "is_main": false
            },
            {
              "formula": "NH3",
              "is_main": false
            }
          ]
        },
        {
          "label": "অ্যালকাইনের অম্লধর্ম",
          "reagents": [
            "HC≡CH",
            "2Na"
          ],
          "catalysts": [
            "তরল NH3"
          ],
          "products": [
            {
              "formula": "NaC≡CNa",
              "is_main": true
            },
            {
              "formula": "H2↑",
              "is_main": false
            }
          ]
        }
      ]
    },
    {
      "zone": "৩. হ্যালোঅ্যালকেন, অ্যালকোহল, ইথার ও ক্লোরোফর্ম",
      "reactions": [
        {
          "label": "ফিনকেলস্টেইন বিক্রিয়া",
          "reagents": [
            "CH3CH2Cl",
            "NaI"
          ],
          "catalysts": [
            "শুষ্ক CH3COCH3"
          ],
          "products": [
            {
              "formula": "CH3CH2I",
              "is_main": true
            },
            {
              "formula": "NaCl↓ (সাদা অধঃক্ষেপ)",
              "is_main": false
            }
          ]
        },
        {
          "label": "সোয়ার্টস বিক্রিয়া (Swarts)",
          "reagents": [
            "2CH3CH2Cl",
            "Hg2F2"
          ],
          "catalysts": [
            "–"
          ],
          "products": [
            {
              "formula": "2CH3CH2F",
              "is_main": true
            },
            {
              "formula": "Hg2Cl2",
              "is_main": false
            }
          ]
        },
        {
          "label": "ডার্জেন বিক্রিয়া (Darzen)",
          "reagents": [
            "R-OH",
            "SOCl2"
          ],
          "catalysts": [
            "পিরিডিন",
            "Δ"
          ],
          "products": [
            {
              "formula": "R-Cl",
              "is_main": true
            },
            {
              "formula": "HCl↑",
              "is_main": false
            },
            {
              "formula": "SO2↑",
              "is_main": false
            }
          ]
        },
        {
          "label": "উইলিয়ামসন ইথার সংশ্লেষণ",
          "reagents": [
            "R-X",
            "R'-ONa"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "R-O-R'",
              "is_main": true
            },
            {
              "formula": "NaX",
              "is_main": false
            }
          ]
        },
        {
          "label": "ইথার প্রস্তুতি",
          "reagents": [
            "2CH3CH2OH"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "140°C"
          ],
          "products": [
            {
              "formula": "C2H5-O-C2H5",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "অ্যালকোহলের অম্লধর্ম (Na)",
          "reagents": [
            "CH3CH2OH",
            "Na"
          ],
          "catalysts": [
            "কক্ষ তাপমাত্রা"
          ],
          "products": [
            {
              "formula": "C2H5ONa",
              "is_main": true
            },
            {
              "formula": "1/2 H2↑",
              "is_main": false
            }
          ]
        },
        {
          "label": "লুকাস বিকারক পরীক্ষা",
          "reagents": [
            "(CH3)3C-OH / R2CH-OH / RCH2-OH",
            "HCl"
          ],
          "catalysts": [
            "অনার্দ্র ZnCl2",
            "25°C"
          ],
          "products": [
            {
              "formula": "R-Cl↓ + H2O (3° তাৎক্ষণিক, 2° ৫–১০ মি., 1° তাপ লাগে)",
              "is_main": true
            }
          ]
        },
        {
          "label": "গ্রিগনার্ড বিকারক বিক্রিয়া",
          "reagents": [
            "HCHO / R'CHO / R'COR''",
            "RMgX"
          ],
          "catalysts": [
            "১. শুষ্ক ইথার",
            "২. H2O/H+",
            "Δ"
          ],
          "products": [
            {
              "formula": "1° / 2° / 3° Alcohol",
              "is_main": true
            },
            {
              "formula": "Mg(OH)X",
              "is_main": false
            }
          ]
        },
        {
          "label": "নাইট্রাইল প্রস্তুতি",
          "reagents": [
            "CH3CH2Cl",
            "KCN"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "CH3CH2CN",
              "is_main": true
            },
            {
              "formula": "KCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "সায়ানাইডের আর্দ্রবিশ্লেষণ",
          "reagents": [
            "CH3CH2CN",
            "2H2O"
          ],
          "catalysts": [
            "H+ / HCl"
          ],
          "products": [
            {
              "formula": "CH3CH2COOH",
              "is_main": true
            },
            {
              "formula": "NH4Cl",
              "is_main": false
            }
          ]
        },
        {
          "label": "মেন্ডিয়াস বিজারণ",
          "reagents": [
            "CH3CH2CN",
            "4[H]"
          ],
          "catalysts": [
            "LiAlH4 বা Na/C2H5OH"
          ],
          "products": [
            {
              "formula": "CH3CH2CH2NH2",
              "is_main": true
            }
          ]
        },
        {
          "label": "১° অ্যালিফ্যাটিক অ্যামিন + HNO2",
          "reagents": [
            "CH3CH2CH2NH2",
            "HNO2"
          ],
          "catalysts": [
            "NaNO2 + HCl"
          ],
          "products": [
            {
              "formula": "CH3CH2CH2OH",
              "is_main": true
            },
            {
              "formula": "N2↑",
              "is_main": false
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "১° অ্যালকোহলের জারণ",
          "reagents": [
            "CH3CH2OH",
            "[O]"
          ],
          "catalysts": [
            "K2Cr2O7 / গাঢ় H2SO4"
          ],
          "products": [
            {
              "formula": "CH3CHO → CH3COOH",
              "is_main": true
            }
          ]
        },
        {
          "label": "গাঁজন প্রক্রিয়ায় ইথানল",
          "reagents": [
            "2(C6H10O5)n",
            "nH2O"
          ],
          "catalysts": [
            "ডায়াস্টেজ → মল্টেজ → জাইমেজ",
            "25°C–30°C"
          ],
          "products": [
            {
              "formula": "CH3CH2OH",
              "is_main": true
            },
            {
              "formula": "CO2↑",
              "is_main": false
            }
          ]
        },
        {
          "label": "অ্যাক্রোলিন পরীক্ষা (গ্লিসারিন)",
          "reagents": [
            "CH2OH-CHOH-CH2OH"
          ],
          "catalysts": [
            "KHSO4 বা P2O5",
            "Δ"
          ],
          "products": [
            {
              "formula": "CH2=CH-CHO (অ্যাক্রোলিন)",
              "is_main": true
            },
            {
              "formula": "2H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "ক্লোরোফর্মের জারণ (রোধে ১% EtOH)",
          "reagents": [
            "2CHCl3",
            "O2"
          ],
          "catalysts": [
            "সূর্যালোক (hν)"
          ],
          "products": [
            {
              "formula": "2COCl2 (বিষাক্ত ফসজিন)",
              "is_main": true
            },
            {
              "formula": "2HCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "ক্লোরোপিক্রিন (কাঁদানে গ্যাস)",
          "reagents": [
            "CHCl3",
            "HNO3"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "CCl3-NO2 (ক্লোরোপিক্রিন)",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        }
      ]
    },
    {
      "zone": "৪. অ্যালডিহাইড ও কিটোন (Aldehydes & Ketones)",
      "reactions": [
        {
          "label": "মিথান্যালের জারণ",
          "reagents": [
            "HCHO",
            "[O]"
          ],
          "catalysts": [
            "K2Cr2O7 / H+"
          ],
          "products": [
            {
              "formula": "HCOOH",
              "is_main": true
            }
          ]
        },
        {
          "label": "ক্যানিজারো বিক্রিয়া (α-H বিহীন)",
          "reagents": [
            "2HCHO"
          ],
          "catalysts": [
            "50% NaOH",
            "20°C–30°C"
          ],
          "products": [
            {
              "formula": "CH3OH",
              "is_main": true
            },
            {
              "formula": "HCOONa",
              "is_main": false
            }
          ]
        },
        {
          "label": "অ্যালডল ঘনীভবন (α-H যুক্ত)",
          "reagents": [
            "2CH3CHO"
          ],
          "catalysts": [
            "লঘু NaOH",
            "20°C–30°C"
          ],
          "products": [
            {
              "formula": "CH3CH(OH)CH2CHO → CH3CH=CHCHO",
              "is_main": true
            }
          ]
        },
        {
          "label": "হ্যালোফরম / আয়োডোফরম বিক্রিয়া",
          "reagents": [
            "R-CO-CH3",
            "3I2",
            "4NaOH"
          ],
          "catalysts": [
            "Δ (60°C)"
          ],
          "products": [
            {
              "formula": "CHI3↓ (হলুদ অধঃক্ষেপ)",
              "is_main": true
            },
            {
              "formula": "RCOONa",
              "is_main": false
            },
            {
              "formula": "3NaI",
              "is_main": false
            },
            {
              "formula": "3H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "টলেন বিকারক পরীক্ষা",
          "reagents": [
            "RCHO",
            "2[Ag(NH3)2]OH"
          ],
          "catalysts": [
            "50°C–60°C"
          ],
          "products": [
            {
              "formula": "2Ag↓ (সিলভার মিরর)",
              "is_main": true
            },
            {
              "formula": "RCOONH4",
              "is_main": false
            },
            {
              "formula": "3NH3",
              "is_main": false
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "ফেহলিং দ্রবণ পরীক্ষা",
          "reagents": [
            "RCHO",
            "2Cu(OH)2",
            "NaOH"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "Cu2O↓ (লাল অধঃক্ষেপ)",
              "is_main": true
            },
            {
              "formula": "RCOONa",
              "is_main": false
            },
            {
              "formula": "3H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "কার্বনিল মূলক শনাক্তকরণ",
          "reagents": [
            "RCHO / R2CO",
            "2,4-DNP"
          ],
          "catalysts": [
            "-H2O"
          ],
          "products": [
            {
              "formula": "2,4-DNP Hydrazone↓ (হলুদ/কমলা)",
              "is_main": true
            }
          ]
        },
        {
          "label": "সিফ বিকারক পরীক্ষা",
          "reagents": [
            "RCHO",
            "সিফ বিকারক (বর্ণহীন)"
          ],
          "catalysts": [
            "কক্ষ তাপমাত্রা"
          ],
          "products": [
            {
              "formula": "গোলাপি/ম্যাজেন্টা বর্ণ",
              "is_main": true
            }
          ]
        },
        {
          "label": "কার্বনিল ঘনীভবন বিক্রিয়া",
          "reagents": [
            "RCHO",
            "NH2-Y"
          ],
          "catalysts": [
            "-H2O"
          ],
          "products": [
            {
              "formula": "RCH=N-Y",
              "is_main": true
            }
          ]
        },
        {
          "label": "সিফ-ক্ষারক প্রস্তুতি",
          "reagents": [
            "C6H5CHO",
            "H2N-R"
          ],
          "catalysts": [
            "–"
          ],
          "products": [
            {
              "formula": "C6H5-CH=N-R",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "ক্লিমেনসন বিজারণ",
          "reagents": [
            "R-CO-R'",
            "4[H]"
          ],
          "catalysts": [
            "Zn-Hg",
            "গাঢ় HCl"
          ],
          "products": [
            {
              "formula": "R-CH2-R'",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "উলফ-কিশনার বিজারণ",
          "reagents": [
            "R-CO-R'"
          ],
          "catalysts": [
            "H2N-NH2",
            "KOH/গ্লাইকল",
            "Δ"
          ],
          "products": [
            {
              "formula": "R-CH2-R'",
              "is_main": true
            },
            {
              "formula": "N2",
              "is_main": false
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "রোজেনমুন্ড বিজারণ",
          "reagents": [
            "CH3CH2COCl",
            "H2"
          ],
          "catalysts": [
            "Pd",
            "BaSO4"
          ],
          "products": [
            {
              "formula": "CH3CH2CHO",
              "is_main": true
            },
            {
              "formula": "HCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "স্টিফেন বিজারণ",
          "reagents": [
            "R-C≡N",
            "2[H]"
          ],
          "catalysts": [
            "SnCl2 + HCl",
            "H2O",
            "Δ"
          ],
          "products": [
            {
              "formula": "R-CHO",
              "is_main": true
            },
            {
              "formula": "NH4Cl",
              "is_main": false
            }
          ]
        },
        {
          "label": "ইউরোট্রপিন প্রস্তুতি",
          "reagents": [
            "6HCHO",
            "4NH3"
          ],
          "catalysts": [
            "–"
          ],
          "products": [
            {
              "formula": "(CH2)6N4 (ইউরোট্রপিন)",
              "is_main": true
            },
            {
              "formula": "6H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "অ্যালডিহাইডের পলিমারকরণ",
          "reagents": [
            "3CH3CHO / 4CH3CHO"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "কক্ষ তাপ / 0°C"
          ],
          "products": [
            {
              "formula": "(CH3CHO)3 (প্যারালডিহাইড) / (CH3CHO)4 (মেটালডিহাইড)",
              "is_main": true
            }
          ]
        }
      ]
    },
    {
      "zone": "৫. কার্বক্সিলিক এসিড, জাতক ও অ্যামিন (Carboxylic Acids & Amines)",
      "reactions": [
        {
          "label": "ডিকার্বক্সিলেশন",
          "reagents": [
            "CH3COONa",
            "NaOH"
          ],
          "catalysts": [
            "CaO",
            "Δ"
          ],
          "products": [
            {
              "formula": "CH4",
              "is_main": true
            },
            {
              "formula": "Na2CO3",
              "is_main": false
            }
          ]
        },
        {
          "label": "কোব তড়িৎ বিশ্লেষণ",
          "reagents": [
            "2CH3COONa"
          ],
          "catalysts": [
            "তড়িৎ বিশ্লেষণ (H2O)"
          ],
          "products": [
            {
              "formula": "CH3CH3",
              "is_main": true
            },
            {
              "formula": "2CO2↑",
              "is_main": false
            },
            {
              "formula": "H2↑",
              "is_main": false
            }
          ]
        },
        {
          "label": "অ্যামোনিয়াম অ্যাসিটেট গঠন",
          "reagents": [
            "CH3COOH",
            "NH3"
          ],
          "catalysts": [
            "কক্ষ তাপমাত্রা"
          ],
          "products": [
            {
              "formula": "CH3COONH4",
              "is_main": true
            }
          ]
        },
        {
          "label": "অ্যাসিটামাইড প্রস্তুতি",
          "reagents": [
            "CH3COONH4"
          ],
          "catalysts": [
            "Δ (-H2O)"
          ],
          "products": [
            {
              "formula": "CH3CONH2",
              "is_main": true
            }
          ]
        },
        {
          "label": "হফম্যান ক্ষুদ্রাংশকরণ",
          "reagents": [
            "CH3CONH2",
            "Br2",
            "4KOH"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "CH3NH2",
              "is_main": true
            },
            {
              "formula": "2KBr",
              "is_main": false
            },
            {
              "formula": "K2CO3",
              "is_main": false
            },
            {
              "formula": "2H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "কার্বক্সিলিক এসিডের বিজারণ",
          "reagents": [
            "CH3COOH",
            "4[H]"
          ],
          "catalysts": [
            "LiAlH4"
          ],
          "products": [
            {
              "formula": "C2H5OH",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "অ্যাসাইল ক্লোরাইড প্রস্তুতি",
          "reagents": [
            "CH3CH2COOH"
          ],
          "catalysts": [
            "PCl5 বা SOCl2"
          ],
          "products": [
            {
              "formula": "CH3CH2COCl",
              "is_main": true
            }
          ]
        },
        {
          "label": "HVZ Reaction",
          "reagents": [
            "CH3CH2COOH",
            "Br2"
          ],
          "catalysts": [
            "Red P",
            "Δ"
          ],
          "products": [
            {
              "formula": "CH3CH(Br)COOH",
              "is_main": true
            },
            {
              "formula": "HBr",
              "is_main": false
            }
          ]
        },
        {
          "label": "ক্যাকোডিল অক্সাইড পরীক্ষা",
          "reagents": [
            "4CH3COONa",
            "As2O3"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "[(CH3)2As]2O (তীব্র দুর্গন্ধ)",
              "is_main": true
            },
            {
              "formula": "2Na2CO3",
              "is_main": false
            },
            {
              "formula": "2CO2",
              "is_main": false
            }
          ]
        },
        {
          "label": "ফিশার এস্টারীকরণ",
          "reagents": [
            "R-COOH",
            "R'-OH"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "Δ"
          ],
          "products": [
            {
              "formula": "R-COOR'",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "ক্লেইজেন ঘনীভবন",
          "reagents": [
            "2R-CH2-COOR'"
          ],
          "catalysts": [
            "NaOR'",
            "H3O+"
          ],
          "products": [
            {
              "formula": "R-CH2-CO-CH(R)-COOR' (β-কিটো এস্টার)",
              "is_main": true
            },
            {
              "formula": "R'OH",
              "is_main": false
            }
          ]
        },
        {
          "label": "সাবানায়ন বিক্রিয়া",
          "reagents": [
            "ট্রাইগ্লিসারাইড",
            "3NaOH"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "3RCOONa (সাবান)",
              "is_main": true
            },
            {
              "formula": "গ্লিসারিন",
              "is_main": false
            }
          ]
        },
        {
          "label": "গ্যাব্রিয়েল থ্যালিমাইড সংশ্লেষণ",
          "reagents": [
            "থ্যালিমাইড"
          ],
          "catalysts": [
            "১. KOH ২. R-X ৩. NaOH(aq)"
          ],
          "products": [
            {
              "formula": "R-NH2 (শুধু ১° অ্যালিফ্যাটিক অ্যামিন)",
              "is_main": true
            }
          ]
        },
        {
          "label": "হিনসবার্গ পরীক্ষণ",
          "reagents": [
            "1° / 2° / 3° Amine",
            "C6H5SO2Cl"
          ],
          "catalysts": [
            "NaOH"
          ],
          "products": [
            {
              "formula": "দ্রবণীয় / অদ্রবণীয় অধঃক্ষেপ / বিক্রিয়া নেই",
              "is_main": true
            }
          ]
        },
        {
          "label": "কার্বিল অ্যামিন বিক্রিয়া",
          "reagents": [
            "R/Ar-NH2",
            "CHCl3",
            "3KOH(alc)"
          ],
          "catalysts": [
            "60°C–70°C"
          ],
          "products": [
            {
              "formula": "R/Ar-N≡C (দুর্গন্ধ)",
              "is_main": true
            },
            {
              "formula": "3KCl",
              "is_main": false
            },
            {
              "formula": "3H2O",
              "is_main": false
            }
          ]
        }
      ]
    },
    {
      "zone": "৬. অ্যারোমেটিক যৌগসমূহ (Aromatic Compounds)",
      "reactions": [
        {
          "label": "নাইট্রেশন",
          "reagents": [
            "Benzene",
            "HNO3"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "55°C–60°C"
          ],
          "products": [
            {
              "formula": "Nitrobenzene",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "সালফোনেশন",
          "reagents": [
            "Benzene",
            "H2SO4(SO3)"
          ],
          "catalysts": [
            "80°C"
          ],
          "products": [
            {
              "formula": "C6H5SO3H",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "হ্যালোজেনেশন",
          "reagents": [
            "Benzene",
            "Cl2"
          ],
          "catalysts": [
            "FeCl3 / AlCl3"
          ],
          "products": [
            {
              "formula": "Chlorobenzene",
              "is_main": true
            },
            {
              "formula": "HCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "ফ্রিডেল-ক্রাফটস অ্যালকাইলেশন",
          "reagents": [
            "Benzene",
            "CH3Cl"
          ],
          "catalysts": [
            "anhydrous AlCl3"
          ],
          "products": [
            {
              "formula": "Toluene",
              "is_main": true
            },
            {
              "formula": "HCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "ফ্রিডেল-ক্রাফটস অ্যাসাইলেশন",
          "reagents": [
            "Benzene",
            "CH3COCl"
          ],
          "catalysts": [
            "anhydrous AlCl3"
          ],
          "products": [
            {
              "formula": "Acetophenone",
              "is_main": true
            },
            {
              "formula": "HCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "গ্যাটারম্যান-কচ বিক্রিয়া",
          "reagents": [
            "C6H6",
            "CO",
            "HCl"
          ],
          "catalysts": [
            "অনার্দ্র AlCl3"
          ],
          "products": [
            {
              "formula": "C6H5CHO",
              "is_main": true
            }
          ]
        },
        {
          "label": "ইটার্ড বিক্রিয়া (Etard)",
          "reagents": [
            "C6H5CH3",
            "2[O]"
          ],
          "catalysts": [
            "CrO2Cl2 বা MnO2/65% H2SO4",
            "45°C"
          ],
          "products": [
            {
              "formula": "C6H5CHO",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "টলুইনের পার্শ্ব-শিকল জারণ",
          "reagents": [
            "C6H5CH3",
            "3[O]"
          ],
          "catalysts": [
            "KMnO4 (H+/OH-)",
            "Δ"
          ],
          "products": [
            {
              "formula": "C6H5COOH",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "পার্কিন বিক্রিয়া",
          "reagents": [
            "C6H5CHO",
            "(CH3CO)2O"
          ],
          "catalysts": [
            "CH3COONa",
            "180°C"
          ],
          "products": [
            {
              "formula": "C6H5CH=CH-COOH (সিনামিক এসিড)",
              "is_main": true
            },
            {
              "formula": "CH3COOH",
              "is_main": false
            }
          ]
        },
        {
          "label": "ফেনল থেকে বেনজিন",
          "reagents": [
            "C6H5OH",
            "Zn"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "C6H6",
              "is_main": true
            },
            {
              "formula": "ZnO",
              "is_main": false
            }
          ]
        },
        {
          "label": "রাইমার-টাইম্যান বিক্রিয়া",
          "reagents": [
            "C6H5OH",
            "CHCl3",
            "3KOH"
          ],
          "catalysts": [
            "60°C",
            "H3O+"
          ],
          "products": [
            {
              "formula": "o-C6H4(OH)CHO",
              "is_main": true
            },
            {
              "formula": "3KCl",
              "is_main": false
            },
            {
              "formula": "2H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "কোব বিক্রিয়া (Kolbe)",
          "reagents": [
            "C6H5ONa",
            "CO2"
          ],
          "catalysts": [
            "130°C",
            "5–7 atm",
            "H3O+"
          ],
          "products": [
            {
              "formula": "স্যালিসাইলিক এসিড",
              "is_main": true
            }
          ]
        },
        {
          "label": "ডাউ পদ্ধতি (Dow's Process)",
          "reagents": [
            "C6H5Cl",
            "2NaOH"
          ],
          "catalysts": [
            "400°C",
            "150 atm",
            "H3O+"
          ],
          "products": [
            {
              "formula": "C6H5OH",
              "is_main": true
            },
            {
              "formula": "NaCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "কিউমিন-ফেনল প্রস্তুতি",
          "reagents": [
            "C6H5CH(CH3)2",
            "O2"
          ],
          "catalysts": [
            "Co",
            "130°C",
            "লঘু H2SO4"
          ],
          "products": [
            {
              "formula": "C6H5OH",
              "is_main": true
            },
            {
              "formula": "CH3COCH3",
              "is_main": false
            }
          ]
        },
        {
          "label": "ফ্রিজ পুনর্বিন্যাস (Fries)",
          "reagents": [
            "C6H5-OCOCH3"
          ],
          "catalysts": [
            "অনার্দ্র AlCl3",
            "Δ"
          ],
          "products": [
            {
              "formula": "o/p-হাইড্রক্সি অ্যাসিটোফেনোন",
              "is_main": true
            }
          ]
        },
        {
          "label": "ব্রোমিন পানি পরীক্ষা",
          "reagents": [
            "C6H5OH / C6H5NH2",
            "3Br2(aq)"
          ],
          "catalysts": [
            "কক্ষ তাপমাত্রা"
          ],
          "products": [
            {
              "formula": "2,4,6-ট্রাইব্রোমো যৌগ↓ (সাদা)",
              "is_main": true
            },
            {
              "formula": "3HBr",
              "is_main": false
            }
          ]
        },
        {
          "label": "FeCl3 দ্বারা ফেনল শনাক্তকরণ",
          "reagents": [
            "6C6H5OH",
            "FeCl3"
          ],
          "catalysts": [
            "কক্ষ তাপমাত্রা"
          ],
          "products": [
            {
              "formula": "[Fe(OC6H5)6]3- (বেগুনি বর্ণ)",
              "is_main": true
            }
          ]
        },
        {
          "label": "লিবারম্যান পরীক্ষা",
          "reagents": [
            "C6H5OH",
            "NaNO2 + গাঢ় H2SO4"
          ],
          "catalysts": [
            "NaOH"
          ],
          "products": [
            {
              "formula": "ইন্ডোফেনল (লাল ⟶ নীল/সবুজ)",
              "is_main": true
            }
          ]
        },
        {
          "label": "নাইট্রোবেনজিনের বিজারণ",
          "reagents": [
            "C6H5NO2",
            "[H]"
          ],
          "catalysts": [
            "Sn/HCl | Zn/NH4Cl | Zn/NaOH"
          ],
          "products": [
            {
              "formula": "C6H5NH2 | C6H5NHOH | C6H5NH-NHC6H5",
              "is_main": true
            }
          ]
        },
        {
          "label": "ডায়াজোটাইজেশন বিক্রিয়া",
          "reagents": [
            "Aniline",
            "NaNO2 + 2HCl"
          ],
          "catalysts": [
            "0°C–5°C"
          ],
          "products": [
            {
              "formula": "C6H5N2+Cl- (ডায়াজোনিয়াম ক্লোরাইড)",
              "is_main": true
            }
          ]
        },
        {
          "label": "ডায়াজোনিয়াম থেকে বেনজিন",
          "reagents": [
            "C6H5N2+Cl-",
            "H3PO2",
            "H2O"
          ],
          "catalysts": [
            "উষ্ণ"
          ],
          "products": [
            {
              "formula": "C6H6",
              "is_main": true
            },
            {
              "formula": "N2",
              "is_main": false
            },
            {
              "formula": "H3PO3",
              "is_main": false
            },
            {
              "formula": "HCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "স্যান্ডমেয়ার বিক্রিয়া",
          "reagents": [
            "C6H5N2+Cl-"
          ],
          "catalysts": [
            "Cu2X2",
            "HX",
            "100°C"
          ],
          "products": [
            {
              "formula": "C6H5-X (X=Cl,Br,CN)",
              "is_main": true
            },
            {
              "formula": "N2↑",
              "is_main": false
            }
          ]
        },
        {
          "label": "গ্যাটারম্যান বিক্রিয়া",
          "reagents": [
            "C6H5N2+Cl-"
          ],
          "catalysts": [
            "Cu",
            "HCl",
            "Δ"
          ],
          "products": [
            {
              "formula": "C6H5-Cl",
              "is_main": true
            },
            {
              "formula": "N2↑",
              "is_main": false
            }
          ]
        },
        {
          "label": "Balz-Schiemann Reaction",
          "reagents": [
            "C6H5N2+Cl-",
            "HBF4"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "Fluorobenzene (C6H5F)",
              "is_main": true
            },
            {
              "formula": "N2↑",
              "is_main": false
            },
            {
              "formula": "BF3↑",
              "is_main": false
            }
          ]
        },
        {
          "label": "কাপলিং / যুগলায়ন বিক্রিয়া",
          "reagents": [
            "C6H5N2+Cl-",
            "Phenol"
          ],
          "catalysts": [
            "NaOH",
            "0°C–5°C"
          ],
          "products": [
            {
              "formula": "p-Hydroxyazobenzene",
              "is_main": true
            },
            {
              "formula": "HCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "ফিটিগ / উলম্যান বিক্রিয়া",
          "reagents": [
            "2C6H5-X",
            "2Na / 2Cu"
          ],
          "catalysts": [
            "শুষ্ক ইথার",
            "Δ / Δ"
          ],
          "products": [
            {
              "formula": "বাইফিনাইল (C6H5-C6H5)",
              "is_main": true
            }
          ]
        },
        {
          "label": "উর্টজ-ফিটিগ বিক্রিয়া",
          "reagents": [
            "C6H5-X",
            "2Na",
            "R-X"
          ],
          "catalysts": [
            "শুষ্ক ইথার",
            "Δ"
          ],
          "products": [
            {
              "formula": "C6H5-R",
              "is_main": true
            },
            {
              "formula": "2NaX",
              "is_main": false
            }
          ]
        },
        {
          "label": "বার্চ বিজারণ (Birch)",
          "reagents": [
            "C6H6",
            "2[H]"
          ],
          "catalysts": [
            "Na/তরল NH3",
            "EtOH",
            "-33°C"
          ],
          "products": [
            {
              "formula": "1,4-সাইক্লোহেক্সাডাইইন",
              "is_main": true
            }
          ]
        }
      ]
    },
    {
      "zone": "৭. দৈনন্দিন জীবনের বিশেষ যৌগ (TNT, ডেটল, প্যারাসিটামল, অ্যাসপিরিন, DDT)",
      "reactions": [
        {
          "label": "TNT প্রস্তুতি (৩ ধাপে)",
          "reagents": [
            "C6H5CH3",
            "3HNO3"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "30°C → 60°C → 110°C"
          ],
          "products": [
            {
              "formula": "2,4,6-Trinitrotoluene (TNT)",
              "is_main": true
            },
            {
              "formula": "3H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "পিকরিক এসিড প্রস্তুতি",
          "reagents": [
            "C6H5OH",
            "3HNO3"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "100°C"
          ],
          "products": [
            {
              "formula": "2,4,6-ট্রাইনাইট্রোফেনল (পিকরিক এসিড)",
              "is_main": true
            },
            {
              "formula": "3H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "নাইট্রোগ্লিসারিন (ডিনামাইট)",
          "reagents": [
            "CH2OH-CHOH-CH2OH",
            "3HONO2"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "10°C–20°C"
          ],
          "products": [
            {
              "formula": "গ্লিসারিল ট্রাইনাইট্রেট (নাইট্রোগ্লিসারিন)",
              "is_main": true
            },
            {
              "formula": "3H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "ডেটলের সক্রিয় উপাদান (ক্লোরোজাইলিনল)",
          "reagents": [
            "3,5-(CH3)2C6H3OH",
            "Cl2"
          ],
          "catalysts": [
            "FeCl3"
          ],
          "products": [
            {
              "formula": "4-Cl-3,5-(CH3)2C6H2OH (ক্লোরোজাইলিনল/ডেটল)",
              "is_main": true
            },
            {
              "formula": "HCl",
              "is_main": false
            }
          ]
        },
        {
          "label": "প্যারাসিটামল (অ্যাসিট্যামিনোফেন)",
          "reagents": [
            "C6H5OH"
          ],
          "catalysts": [
            "১. লঘু HNO3 (20°C)",
            "২. Sn/HCl",
            "৩. (CH3CO)2O"
          ],
          "products": [
            {
              "formula": "p-HO-C6H4-NHCOCH3 (প্যারাসিটামল)",
              "is_main": true
            }
          ]
        },
        {
          "label": "অ্যাসপিরিন প্রস্তুতি",
          "reagents": [
            "o-C6H4(OH)COOH",
            "(CH3CO)2O"
          ],
          "catalysts": [
            "গাঢ় H2SO4 / H3PO4",
            "50°C–60°C"
          ],
          "products": [
            {
              "formula": "o-C6H4(OCOCH3)COOH (অ্যাসপিরিন)",
              "is_main": true
            },
            {
              "formula": "CH3COOH",
              "is_main": false
            }
          ]
        },
        {
          "label": "অয়েল অব উইন্টারগ্রিন",
          "reagents": [
            "o-C6H4(OH)COOH",
            "CH3OH"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "Δ"
          ],
          "products": [
            {
              "formula": "মিথাইল স্যালিসাইলেট (উইন্টারগ্রিন)",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "ডিডিটি (DDT) প্রস্তুতি",
          "reagents": [
            "CCl3CHO",
            "2C6H5Cl"
          ],
          "catalysts": [
            "গাঢ় H2SO4",
            "Δ"
          ],
          "products": [
            {
              "formula": "CCl3-CH(C6H4Cl)2 (DDT)",
              "is_main": true
            },
            {
              "formula": "H2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "গ্যামাক্সিন (লিন্ডেন)",
          "reagents": [
            "C6H6",
            "3Cl2"
          ],
          "catalysts": [
            "সূর্যালোক (hν)"
          ],
          "products": [
            {
              "formula": "C6H6Cl6 (গ্যামাক্সিন / BHC)",
              "is_main": true
            }
          ]
        },
        {
          "label": "ডিটারজেন্ট প্রস্তুতি",
          "reagents": [
            "R-C6H5 (লরাইল বেনজিন)"
          ],
          "catalysts": [
            "১. গাঢ় H2SO4",
            "২. NaOH"
          ],
          "products": [
            {
              "formula": "R-C6H4-SO3-Na+ (ডিটারজেন্ট)",
              "is_main": true
            }
          ]
        }
      ]
    },
    {
      "zone": "৮. পলিমারসমূহ (Polymers — সংযোজন ও ঘনীভবন)",
      "reactions": [
        {
          "label": "পলিথিন (LDPE) পলিমারকরণ",
          "reagents": [
            "n(CH2=CH2)"
          ],
          "catalysts": [
            "1000–1200 atm",
            "473K (200°C)",
            "O2"
          ],
          "products": [
            {
              "formula": "(-CH2-CH2-)n (LDPE)",
              "is_main": true
            }
          ]
        },
        {
          "label": "উচ্চ ঘনত্বের পলিথিন (HDPE)",
          "reagents": [
            "n(CH2=CH2)"
          ],
          "catalysts": [
            "TiCl4 + (C2H5)3Al",
            "60°C–70°C",
            "1–10 atm"
          ],
          "products": [
            {
              "formula": "(-CH2-CH2-)n (HDPE)",
              "is_main": true
            }
          ]
        },
        {
          "label": "পলিপ্রোপিন (PP)",
          "reagents": [
            "n(CH3-CH=CH2)"
          ],
          "catalysts": [
            "জিগলার-নাটা প্রভাবক"
          ],
          "products": [
            {
              "formula": "(-CH(CH3)-CH2-)n (পলিপ্রোপিন)",
              "is_main": true
            }
          ]
        },
        {
          "label": "পিভিসি (PVC)",
          "reagents": [
            "n(CH2=CHCl)"
          ],
          "catalysts": [
            "R2O2 (পারঅক্সাইড)",
            "উচ্চ তাপ ও চাপ"
          ],
          "products": [
            {
              "formula": "(-CH2-CHCl-)n (PVC)",
              "is_main": true
            }
          ]
        },
        {
          "label": "পলিস্টাইরিন (PS)",
          "reagents": [
            "n(C6H5CH=CH2)"
          ],
          "catalysts": [
            "পারঅক্সাইড"
          ],
          "products": [
            {
              "formula": "(-CH(C6H5)-CH2-)n (পলিস্টাইরিন)",
              "is_main": true
            }
          ]
        },
        {
          "label": "অরলন / এক্রিলান",
          "reagents": [
            "n(CH2=CH-CN)"
          ],
          "catalysts": [
            "পারঅক্সাইড"
          ],
          "products": [
            {
              "formula": "(-CH2-CH(CN)-)n (অরলন/PAN)",
              "is_main": true
            }
          ]
        },
        {
          "label": "টেফলন (PTFE)",
          "reagents": [
            "n(CF2=CF2)"
          ],
          "catalysts": [
            "(NH4)2S2O8",
            "উচ্চ চাপ"
          ],
          "products": [
            {
              "formula": "(-CF2-CF2-)n (টেফলন/PTFE)",
              "is_main": true
            }
          ]
        },
        {
          "label": "প্লেক্সিগ্লাস (PMMA)",
          "reagents": [
            "n(CH2=C(CH3)COOCH3)"
          ],
          "catalysts": [
            "পারঅক্সাইড"
          ],
          "products": [
            {
              "formula": "(-CH2-C(CH3)(COOCH3)-)n (PMMA)",
              "is_main": true
            }
          ]
        },
        {
          "label": "নিওপ্রিন (কৃত্রিম রাবার)",
          "reagents": [
            "n(CH2=C(Cl)-CH=CH2)"
          ],
          "catalysts": [
            "পারঅক্সাইড"
          ],
          "products": [
            {
              "formula": "(-CH2-C(Cl)=CH-CH2-)n (নিওপ্রিন)",
              "is_main": true
            }
          ]
        },
        {
          "label": "বিউনা-এস রাবার",
          "reagents": [
            "n(CH2=CH-CH=CH2)",
            "n(C6H5CH=CH2)"
          ],
          "catalysts": [
            "Na"
          ],
          "products": [
            {
              "formula": "বিউনা-এস (Buna-S কো-পলিমার)",
              "is_main": true
            }
          ]
        },
        {
          "label": "রাবার ও ভলকানাইজেশন",
          "reagents": [
            "n(আইসোপ্রিন)"
          ],
          "catalysts": [
            "+ S (3–5%)",
            "140°C"
          ],
          "products": [
            {
              "formula": "প্রাকৃতিক রাবার → ভলকানাইজড রাবার",
              "is_main": true
            }
          ]
        },
        {
          "label": "নাইলন-৬,৬ (পলিঅ্যামাইড)",
          "reagents": [
            "অ্যাডিপিক এসিড",
            "হেক্সামিথিলিন ডাইঅ্যামিন"
          ],
          "catalysts": [
            "200°C–280°C (Δ)"
          ],
          "products": [
            {
              "formula": "নাইলন-৬,৬",
              "is_main": true
            },
            {
              "formula": "2nH2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "নাইলন-৬",
          "reagents": [
            "n(ক্যাপ্রোল্যাকটাম)"
          ],
          "catalysts": [
            "H2O",
            "260°C–270°C"
          ],
          "products": [
            {
              "formula": "নাইলন-৬",
              "is_main": true
            }
          ]
        },
        {
          "label": "টেরিলিন (পলিয়েস্টার)",
          "reagents": [
            "টেরিথ্যালিক এসিড",
            "ইথিলিন গ্লাইকল"
          ],
          "catalysts": [
            "Zn(OAc)2 / Sb2O3",
            "190°C–200°C"
          ],
          "products": [
            {
              "formula": "টেরিলিন / ড্যাক্রন (PET)",
              "is_main": true
            },
            {
              "formula": "2nH2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "ব্যাকেলাইট (থার্মোসেটিং)",
          "reagents": [
            "ফেনল",
            "ফরমালডিহাইড"
          ],
          "catalysts": [
            "H+ / OH-",
            "Δ"
          ],
          "products": [
            {
              "formula": "নোভোলাক → ব্যাকেলাইট",
              "is_main": true
            },
            {
              "formula": "nH2O",
              "is_main": false
            }
          ]
        },
        {
          "label": "মেলামাইন ও ইউরিয়া রেজিন",
          "reagents": [
            "মেলামাইন / ইউরিয়া",
            "HCHO"
          ],
          "catalysts": [
            "Δ"
          ],
          "products": [
            {
              "formula": "মেলামাইন / ইউরিয়া-ফরমালডিহাইড রেজিন",
              "is_main": true
            }
          ]
        }
      ]
    }
  ]
};
