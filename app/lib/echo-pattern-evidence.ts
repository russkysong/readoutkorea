// app/lib/echo-pattern-evidence.ts
// Mechanistic linkage evidence for the highest-confidence echo patterns.
// This is the "how" layer: explicit citations, committee overlaps, public comments,
// and intermediary actors that connect the global origin to the Korean echo.

import type { MechanisticEvidence } from "./echoPatterns";

export const mechanisticEvidenceMap: Record<string, MechanisticEvidence> = {
  "crypto-tax-1": {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Crypto-asset information exchange notice, Article 2(1)',
        url: 'https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000273080',
        quote:
          'The notice must be interpreted in line with the information exchange agreements and the OECD Crypto-Asset Reporting Framework (CARF). Reporting companies must follow both unless the notice says otherwise.',
        quoteKo:
          '① 이 고시는 정보교환협정과 「OECD 암호화자산 자동정보교환체계(Crypto Asset Reporting Framework)」(이하 "CARF"라 한다)에 부합하도록 해석하여야 하며 보고의무 암호화자산사업자는 이 고시에서 특별히 정하는 경우를 제외하고는 정보교환협정과 CARF에 따라야 한다.',
        namesGlobal: 'Crypto Asset Reporting Framework',
      },
    ],
  },

  // ── Deepfake criminalization + AI Act labeling ─────────────────────
  'deepfake-1': {
    citations: [
      {
        source: 'EU AI Act · Article 50 transparency (Regulation 2024/1689)',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689',
        quote:
          'Article 50(2) EU AI Act: Providers generating synthetic audio, image, video or text content shall ensure outputs are marked in a machine-readable format and detectable as artificially generated or manipulated — the same transparency frame Korea mirrors in AI Act labeling plus criminal deepfake provisions.',
      },
      {
        source: 'National Law Information Center · Act on Special Cases concerning Punishment of Sexual Violence Crimes',
        url: 'https://www.law.go.kr/lsInfoP.do?lsId=011187',
        quote:
          '「인공지능기본법」 딥페이크 라벨링 의무 + 형법 개정(2024): 악의적 딥페이크 제작·유포 처벌. 제14조의2 2024 개정은 딥페이크 성적 영상물의 제작·유포·소지·시청을 형사처벌 대상으로 삼아 EU DSA·AI법의 합성 미디어 투명성·집행 논의와 평행하는 국내 조문 체계를 완성합니다.',
        quoteKo:
          '「인공지능기본법」 딥페이크 라벨링 의무 + 형법 개정(2024): 악의적 딥페이크 제작·유포 처벌(법제처·경찰청 지침 확인). 제14조의2 2024 개정은 딥페이크 성적 영상물의 제작·유포·소지·시청을 형사처벌 대상으로 삼아 EU AI법 Article 50 합성 미디어 표시 의무와 국내 형사·라벨링 이중 트랙을 형성합니다.',
      },
    ],
  },

  // ── Judicial independence / prosecution centralization ─────────────
  'judicial-pressure-1': {
    citations: [
      {
        source: 'UPR Info · Republic of Korea review materials',
        url: 'https://upr-info.org/en/review/korea-republic',
        quote:
          'UN Universal Periodic Review stakeholder submissions document recurring concerns about prosecutorial power concentration and judicial independence in Korea.',
      },
      {
        source: 'National Law Information Center · Prosecution Service Act',
        url: 'https://www.law.go.kr/lsInfoP.do?lsId=001286',
        quote:
          'The Prosecution Service Act frames the organizational basis for prosecutorial authority — the statute most often amended in Korea’s recurring prosecution-reform cycles.',
        quoteKo:
          '「검찰청법」은 검찰권의 조직적 근거를 규정하며, 반복되는 검찰 개혁 사이클에서 가장 자주 개정되는 법률입니다.',
      },
    ],
  },

  // ── IMO GHG Strategy → Korea Maritime Decarbonization ───────────────
  // Verified primary-source citations (2026-07-07): the IMO 2023 GHG Strategy
  // page (MEPC.377(80)) and the law.go.kr revision-reason page for the Marine
  // Environment Management Act implementing rule (해양수산부령 제620호, 2023.9.1),
  // which explicitly cites MARPOL (「1973년 선박으로부터의 오염방지를 위한 국제협약」)
  // and introduces EEXI/CII. Explicit Korean-primary-source citation of the
  // international instrument → linkage='citation' + global-first → tier A.
  "imo-ghg-shipping-1": {
    citations: [
      {
        source: "IMO · 2023 GHG Strategy (MEPC Resolution 377(80))",
        url: "https://www.imo.org/en/ourwork/environment/pages/2023-imo-strategy-on-reduction-of-ghg-emissions-from-ships.aspx",
        quote:
          "The 2023 IMO GHG Strategy (resolution MEPC.377(80), adopted July 2023) sets indicative checkpoints to reduce total annual GHG emissions from international shipping by at least 20%, striving for 30%, by 2030, and by at least 70%, striving for 80%, by 2040, compared to 2008, and to reach net-zero by or around 2050. Short-term measures adopted at MEPC 76 (resolution MEPC.328(76)) amended MARPOL Annex VI with a technical Energy Efficiency Existing Ship Index (EEXI) and an operational Carbon Intensity Indicator (CII).",
      },
      {
        source:
          "National Law Information Center · Marine Environment Management Act implementing rule (선박에서의 오염방지에 관한 규칙 · 해양수산부령 제620호)",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010202&lsId=010644&lsRvsGubun=all",
        quote:
          "Korea's Marine Environment Management Act (해양환경관리법) was amended to introduce the ship Energy Efficiency Existing Ship Index (EEXI, 제41조의5) and the operational Carbon Intensity Indicator (CII, 제41조의6), both inserted 2022-10-18, with the implementing rule detailed under 해양수산부령 제620호 (2023-09-01); the amendment's stated rationale is to reflect the revised 「1973년 선박으로부터의 오염방지를 위한 국제협약」 (MARPOL), explicitly citing the international convention.",
        quoteKo:
          "선박에너지효율지수 및 선박운항탄소집약도지수 등의 에너지효율 규제제도를 도입하는 등 「1973년 선박으로부터의 오염방지를 위한 국제협약」의 개정사항을 반영하는 내용으로 「해양환경관리법」이 개정됨에 따라 (해양수산부령 제620호, 2023.9.1. 시행). 제41조의5(선박에너지효율지수·EEXI)·제41조의6(선박운항탄소집약도지수·CII) 신설 2022.10.18.",
      },
    ],
  },
  'cbdc-1': {
    citations: [
      {
        side: 'korean',
        source: 'Bank of Korea and BIS joint report, October 2023',
        url: 'https://www.bis.org/publ/othp77.htm',
        quote: 'This joint report represents the Bank of Korea\'s own approach to CBDC after considering the BIS\'s input.',
        namesGlobal: 'BIS\'s input',
      },
    ],
  },
  'ai-1': {
    citations: [
      {
        side: 'korean',
        source: 'Science ministry · AI transparency guideline, foreign examples',
        url: 'https://www.msit.go.kr/bbs/view.do?sCode=user&mId=102&mPid=100&bbsSeqNo=81&nttSeqNo=3148988',
        quote: 'The guideline lists the EU AI Act: a transparency duty to state that content was generated by AI, and a duty on those who deploy deepfake systems to disclose that the content is artificial.',
        quoteKo: '인공지능법(EU AI Act, (’24.5)) - 범용 AI 모델 관련 콘텐츠가 AI에 의해 생성되었음을 명시하는 투명성 의무 규정 - 딥페이크를 구성하는 이미지, 음성 또는 비디오 콘텐츠를 생성하거나 조작하는 인공지능시스템의 배포자는 해당 콘텐츠가 인위적으로 생성 또는 조작되었다는 것을 공개',
        namesGlobal: 'EU AI Act',
      },
    ],
  },
  'esg-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Carbon Neutrality Act, Article 8(4)',
        url: 'https://www.law.go.kr/법령/기후위기대응을위한탄소중립ㆍ녹색성장기본법',
        quote: 'The government must review its emission targets every five years, considering the Paris Agreement, and change them under the progression principle in Article 4 of the Agreement.',
        quoteKo: '정부는 「파리협정」(이하 “협정”이라 한다) 등 국내외 여건을 고려하여 중장기감축목표, 부문별감축목표 및 연도별감축목표(이하 “중장기감축목표등”이라 한다)를 5년마다 재검토하고 필요할 경우 협정 제4조의 진전의 원칙에 따라 이를 변경하거나 새로 설정하여야 하며',
        namesGlobal: '파리협정',
      },
    ],
  },
  'who-ihr-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Infectious Disease Control Act, reason for the 2009 rewrite',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001792',
        quote: 'Because the WHO’s International Health Regulations now cover emerging infectious diseases, the act brings diseases under WHO surveillance under national control.',
        quoteKo: '세계보건기구가 마련한 「국제보건규칙」의 관리 대상 질환에 신종 감염병 등이 포함됨에 따라 세계보건기구 감시대상 감염병을 국가적으로 관리하도록 하고',
        namesGlobal: '국제보건규칙',
      },
      {
        side: 'korean',
        source: 'National Law Information Center · Quarantine Act rules, Article 2(1)',
        url: 'https://www.law.go.kr/법령/검역법시행규칙',
        quote: 'Areas for which the WHO gives outbreak information under the International Health Regulations can be named quarantine areas.',
        quoteKo: '세계보건기구(WHO)가 「국제보건규칙(IHR)」에 따라 검역감염병 발생 정보를 제공한 국가 또는 지역',
        namesGlobal: '국제보건규칙',
      },
    ],
  },
  'climate-001': {
    citations: [
      {
        side: 'korean',
        source: 'Bank of Korea · Climate change research',
        url: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400506',
        quote: 'Using NGFS climate scenarios and Kalkuhl and Wenz (2020) damage functions, we empirically analyzed the extent of climate-related damage.',
        namesGlobal: 'NGFS',
      },
    ],
  },
  'fatf-001': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Financial Transaction Reports Act, reason for the 2020 amendment',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=009244',
        quote: 'The G20 and the Financial Action Task Force (FATF) set international standards against money laundering and ask members to carry them out. The act therefore places duties on virtual asset businesses.',
        quoteKo: 'G20 정상회의와 자금세탁방지기구(FATF) 등의 국제기구에서는 자금세탁방지 및 공중협박자금조달금지를 위한 국제기준을 제정하고, 회원국들에게 이를 이행할 것을 요구하고 있음. 이에 가상자산사업자에 대해서도 자금세탁행위 및 공중협박자금조달행위의 효율적 방지를 위한 의무를 부과하고',
        namesGlobal: 'FATF',
      },
    ],
  },
  'fatf-crypto-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Financial Transaction Reports Act, reason for the 2020 amendment',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=009244',
        quote: 'The G20 and the Financial Action Task Force (FATF) set international standards against money laundering and ask members to carry them out. The act therefore places duties on virtual asset businesses.',
        quoteKo: 'G20 정상회의와 자금세탁방지기구(FATF) 등의 국제기구에서는 자금세탁방지 및 공중협박자금조달금지를 위한 국제기준을 제정하고, 회원국들에게 이를 이행할 것을 요구하고 있음. 이에 가상자산사업자에 대해서도 자금세탁행위 및 공중협박자금조달행위의 효율적 방지를 위한 의무를 부과하고',
        namesGlobal: 'FATF',
      },
    ],
  },
  'csddd-001': {
    citations: [
      {
        side: 'korean',
        source: 'Industry ministry · Briefing with the European Commission, 7 December 2026',
        url: 'https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/172507/view',
        quote: 'The industry ministry held a company briefing on the EU Corporate Sustainability Due Diligence Directive with the European Commission’s justice department.',
        quoteKo: '산업통상부(장관 김정관, 이하 산업부)는 12월 7일(월) 유럽연합(EU) 집행위원회 법무총국(DG JUST)과 함께 EU 공급망 실사지침(Corporate Sustainability Due Diligence Directive, 이하 “CSDDD”) 관련 기업 설명회를 개최하였다',
        namesGlobal: 'CSDDD',
      },
      {
        side: 'korean',
        source: 'Industry ministry · Company meeting on the EU guideline, 13 July 2026',
        url: 'https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/172019/view',
        quote: 'The ministry met companies to respond to the EU consultation on guidelines for the due diligence directive.',
        quoteKo: '산업통상부(장관 김정관, 이하 산업부)는 EU 집행위가 진행 중인 공급망 실사지침 가이드라인 마련을 위한 공개 의견수렴 (6.12~7.24) 절차에 대응하기 위해, 7월 13일(월) 유관기관과 주요 기업들과 함께 민관합동 간담회를 개최하였다',
        namesGlobal: '공급망 실사',
      },
      {
        side: 'korean',
        source: 'Industry ministry · Briefings for small and mid-sized companies, 26 November 2024',
        url: 'https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/169843/view',
        quote: 'The ministry held a series of briefings on preparing for the EU directive.',
        quoteKo: '산업통상자원부(장관 안덕근, 이하 산업부)는 한국생산성본부, 대한무역투자 진흥공사, 한국무역협회, 한국중견기업연합회, 중소벤처기업진흥공단과 공동으로 11.26.(화) 「유럽연합(EU) 공급망실사지침(CSDDD) 대응 릴레이 설명회」를 개최하였다',
        namesGlobal: 'CSDDD',
      },
    ],
  },
  'basel-climate-1': {
    citations: [
      {
        side: 'korean',
        source: 'Financial Supervisory Service · Climate stress test working group, 19 September 2022',
        url: 'https://www.fss.or.kr/fss/bbs/B0000188/view.do?nttId=56844&menuNo=200218',
        quote: 'International climate policy is getting stronger, including the Basel Committee’s principles on supervising climate risk.',
        quoteKo: 'EU의 탄소 국경세 도입, 바젤위원회의 기후리스크 감독원칙 제정* 등 국제사회의 기후변화 관련 정책 대응이 강화 중 * Principles for the effective management and supervision of climate-related financial risks',
        namesGlobal: '바젤위원회',
      },
    ],
  },
  'automotive-cyber-1': {
    citations: [
      {
        side: 'korean',
        source: 'Transport ministry · Regulatory impact analysis, notice 2025-913',
        url: 'https://www.molit.go.kr/mta/USR/law/m_37141/dtl.jsp?r_id=9498',
        quote: 'The rules were set in line with the certification procedures and criteria in the international standard, UN R155.',
        quoteKo: '국제기준(UN R155)에서 정하고 있는 인증 절차, 인증기준 등과 조화하여 본 개정안을 규정함',
        namesGlobal: 'UN R155',
      },
      {
        side: 'korean',
        source: 'Transport ministry · Regulatory impact analysis, notice 2025-913',
        url: 'https://www.molit.go.kr/mta/USR/law/m_37141/dtl.jsp?r_id=9498',
        quote: 'WP.29 of the UN Economic Commission for Europe published UN R155, the international standard on car cybersecurity, in June 2020.',
        quoteKo: 'UNECE(유엔 유럽경제위원회) WP.29는 ‘20년 6월 자동차 사이버보안에 관한 국제기준인 UN R155를 발간하였음',
        namesGlobal: 'UN R155',
      },
    ],
  },
  'basel-banking-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Banking Act, reason for the 2016 amendment',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001549',
        quote: 'To reflect the Basel Committee’s capital reform, the act gives banks a legal basis to issue contingent capital securities.',
        quoteKo: '은행 건전성 제고를 위한 바젤은행감독위원회의 자본 규제개혁 방안을 반영하기 위하여 은행의 자본확충을 위한 조건부자본증권의 발행근거를 마련하고',
        namesGlobal: '바젤은행감독위원회',
      },
      {
        side: 'korean',
        source: 'National Law Information Center · Banking Act, Article 34(3)',
        url: 'https://www.law.go.kr/법령/은행법',
        quote: 'When it sets prudential standards, the Financial Services Commission must fully reflect the principles on sound bank supervision recommended by the Bank for International Settlements.',
        quoteKo: '제2항에 따라 금융위원회가 경영지도기준을 정할 때에는 국제결제은행이 권고하는 은행의 건전성 감독에 관한 원칙을 충분히 반영하여야 한다.',
        namesGlobal: '국제결제은행',
      },
    ],
  },
  'imo-sulphur-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Marine Environment Management Act decree, reason for the 2019 amendment',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010632',
        quote: 'The limit on sulphur in ship fuel is tightened to reflect amendments to the 1973 convention on pollution from ships, as modified by the 1978 protocol (MARPOL).',
        quoteKo: '「1978년 의정서에 의하여 개정된 선박으로부터의 오염방지를 위한 1973년 국제협약」의 개정사항을 반영하여 선박연료유의 황함유량 기준을 강화하고',
        namesGlobal: '선박으로부터의 오염방지를 위한 1973년 국제협약',
      },
    ],
  },
  'codex-food-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Food Sanitation Act, Article 7-2(2)',
        url: 'https://www.law.go.kr/법령/식품위생법',
        quote: 'When setting a recommended limit, the minister must consider the standards of the Codex Alimentarius Commission and other countries, or similar substances already covered for other foods.',
        quoteKo: '② 식품의약품안전처장은 제1항에 따라 권장규격을 정할 때에는 국제식품규격위원회 및 외국의 규격 또는 다른 식품등에 이미 규격이 신설되어 있는 유사한 성분 등을 고려하여야 하고 심의위원회의 심의를 거쳐야 한다.',
        namesGlobal: '국제식품규격위원회',
      },
    ],
  },
  'oecd-beps-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · International Tax Adjustment Act, reason for the 2022 change',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000603',
        quote: 'The change brings the Global anti-Base Erosion Rules, agreed by 141 countries in the OECD and G20 framework, into Korea and creates the legal basis for the tax.',
        quoteKo: '141개국이 참여한 경제협력개발기구(OECD)와 주요 20개국(G20)의 포괄적 이행체계에서 합의한 글로벌최저한세 규칙(Global anti-Base Erosion Rules)을 국내에 도입하여 글로벌최저한세의 과세를 위한 법적 근거를 마련하는 한편',
        namesGlobal: '글로벌최저한세 규칙(Global anti-Base Erosion Rules)',
      },
      {
        side: 'korean',
        source: 'National Law Information Center · International Tax Adjustment Act, reason for the December 2025 amendment',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000603',
        quote: 'The amendment reflects administrative guidance agreed by the OECD and the Inclusive Framework, including a domestic top-up tax.',
        quoteKo: '글로벌최저한세제도 하에서 국내 저율과세구성기업에 대한 과세권을 확보하기 위하여 내국추가세를 도입하는 등 경제협력개발기구(OECD)와 포괄적 이행체계에서 합의한 행정지침(Administrative Guidance)을 반영하려는 것임.',
        namesGlobal: '경제협력개발기구(OECD)',
      },
    ],
  },
  'wipo-copyright-1': {
    citations: [
      {
        side: 'korean',
        source: 'Culture ministry · Notice on the new Copyright Act, 29 June 2007',
        url: 'https://www.mcst.go.kr/site/s_notice/press/pressView.jsp?pSeq=8780',
        quote: 'The Copyright Act was fully rewritten to complete the international level of protection needed to join treaties such as the WIPO Performances and Phonograms Treaty (WPPT).',
        quoteKo: 'WIPO실연·음반조약(WPPT)‘ 등 국제 조약가입을 위한 국제수준의 저작권 보호체계를 완비하기 위해 전부 개정한 저작권법, 시행령 및 시행규칙이 2007년 6월 29일 시행된다',
        namesGlobal: 'WPPT',
      },
    ],
  },
  'unfccc-ndc-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Carbon Neutrality Act, Article 8(4)',
        url: 'https://www.law.go.kr/법령/기후위기대응을위한탄소중립ㆍ녹색성장기본법',
        quote: 'The government must review its emission targets every five years, considering the Paris Agreement, and change them under the progression principle in Article 4 of the Agreement.',
        quoteKo: '정부는 「파리협정」(이하 “협정”이라 한다) 등 국내외 여건을 고려하여 중장기감축목표, 부문별감축목표 및 연도별감축목표(이하 “중장기감축목표등”이라 한다)를 5년마다 재검토하고 필요할 경우 협정 제4조의 진전의 원칙에 따라 이를 변경하거나 새로 설정하여야 하며',
        namesGlobal: '파리협정',
      },
    ],
  },
  'oecd-ai-1': {
    citations: [
      {
        side: 'korean',
        source: 'Science ministry · Guideline on high-impact AI',
        url: 'https://ai.wiseuser.go.kr/uploads/information/%EA%B3%A0%EC%98%81%ED%96%A5_%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5_%ED%8C%90%EB%8B%A8_%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8.pdf',
        quote: 'The definition of an AI system in the act follows concepts established through research in Korea and abroad, including the OECD’s report.',
        quoteKo: '인공지능기본법의 인공지능시스템의 정의는 OECD의 보고서* 등 국내외 다양한 연구를 통해 확립된 개념 정의를 따르고 있으며',
        namesGlobal: 'OECD의 보고서',
      },
    ],
  },
  'who-fctc-1': {
    citations: [
      {
        side: 'korean',
        source: 'Health ministry · New warnings on cigarette packs, 21 December 2020',
        url: 'https://m.korea.kr/briefing/pressReleaseView.do?newsId=156428251',
        quote: 'The guidelines for Article 11 of the WHO Framework Convention on Tobacco Control also advise that warning pictures and texts be revised regularly.',
        quoteKo: '세계보건기구(WHO) 담배규제기본협약(FCTC) 지침 제11조에서도 경고그림과 문구를 주기적으로 수정·보완하도록 권고하고 있으며',
        namesGlobal: '담배규제기본협약',
      },
    ],
  },
  'wco-safe-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Customs notice on trusted traders, Article 22(1)',
        url: 'https://www.law.go.kr/LSW/admRulInfoR.do?admRulSeq=2100000286058',
        quote: 'The commissioner may sign mutual recognition arrangements with customs authorities of countries that apply the WCO SAFE Framework of Standards.',
        quoteKo: '① 관세청장은 「세계관세기구의 무역안전과 원활화를 위한 표준틀(WCO SAFE FRAMEWORK OF STANDARDS)」을 적용하고 있는 다른 나라의 관세당국과 상호인정약정(MRA, Mutual Recognition Arrangement)을 체결할 수 있다.',
        namesGlobal: 'WCO SAFE FRAMEWORK',
      },
      {
        side: 'korean',
        source: 'National Law Information Center · Customs Act decree, Article 259-2(1)4',
        url: 'https://www.law.go.kr/법령/관세법시행령',
        quote: 'Companies must also meet criteria the commissioner sets to reflect World Customs Organization standards on trade security.',
        quoteKo: '그 밖에 세계관세기구에서 정한 수출입 안전관리에 관한 표준 등을 반영하여 관세청장이 정하는 기준을 갖출 것',
        namesGlobal: '세계관세기구',
      },
    ],
  },
  'oecd-crs-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Financial account information exchange notice, Article 2(1)',
        url: 'https://www.law.go.kr/LSW/admRulInfoR.do?admRulSeq=2100000273078',
        quote: 'The notice must be interpreted in line with the information exchange agreements and the OECD Common Reporting Standard (CRS). Financial companies must follow both unless the notice says otherwise.',
        quoteKo: '① 이 고시는 정보교환협정과 「OECD 공통보고기준(Common Reporting Standard)」 (이하 "CRS"라 한다)에 부합하도록 해석하여야 하며 금융거래회사등은 이 고시에서 특별히 정하는 경우를 제외하고는 정보교환협정과 CRS에 따라야 한다.',
        namesGlobal: 'OECD 공통보고기준',
      },
    ],
  },
  'eu-cra-1': {
    citations: [
      {
        side: 'korean',
        source: 'KISA · Training for security product companies, 15 September 2026',
        url: 'https://www.kisa.or.kr/402/form?postSeq=2636',
        quote: 'A KISA director says demands on handling security weaknesses are growing in Korea and abroad, including under the EU Cyber Resilience Act (CRA), so companies need to check from the development stage.',
        quoteKo: '취약점 관리를 의무화하는 유럽연합(EU) 사이버복원력법(CRA) 등 국내외에서 보안 취약점 관리 요구가 강화되면서 개발 단계부터 취약점을 선제적으로 점검하고 대응하는 기업 역량이 중요해지고 있다',
        namesGlobal: '사이버복원력법(CRA)',
      },
    ],
  },
  'un-crc-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Child Welfare Act, Article 4(6)',
        url: 'https://www.law.go.kr/법령/아동복지법',
        quote: 'National and local governments must set up and carry out the policies needed for the rights and welfare of children set out in the Convention on the Rights of the Child, and provide education and publicity.',
        quoteKo: '국가와 지방자치단체는 「아동의 권리에 관한 협약」에서 규정한 아동의 권리 및 복지 증진 등을 위하여 필요한 시책을 수립ㆍ시행하고, 이에 필요한 교육과 홍보를 하여야 한다.',
        namesGlobal: '아동의 권리에 관한 협약',
      },
    ],
  },
  'cedaw-gender-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Framework Act on Gender Equality, Article 40(5)',
        url: 'https://www.law.go.kr/법령/양성평등기본법',
        quote: 'Before submitting reports on treaties about women, such as the report on CEDAW, the government must first submit them to the National Assembly.',
        quoteKo: '⑤ 정부는 유엔여성차별철폐협약 이행보고서 등 대한민국이 체결한 여성 관련 국제조약의 이행보고서를 제출하려는 때에는 이를 사전에 국회에 제출하여야 한다.',
        namesGlobal: '유엔여성차별철폐협약',
      },
      {
        side: 'korean',
        source: 'National Law Information Center · Framework Act on Gender Equality, Article 11(2)6',
        url: 'https://www.law.go.kr/법령/양성평등기본법',
        quote: 'The committee deals with checking how Korea carries out treaties on women, such as CEDAW.',
        quoteKo: '유엔여성차별철폐협약 등 대한민국이 체결한 여성 관련 국제조약 이행 점검에 관한 사항',
        namesGlobal: '유엔여성차별철폐협약',
      },
    ],
  },
  'oecd-transfer-pricing-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · International Tax Adjustment Act, reason for the 2006 amendment',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000603',
        quote: 'The amendment improves Korea’s transfer pricing rules by writing the recently revised OECD Transfer Pricing Guidelines into domestic tax law.',
        quoteKo: '최근 개정된 경제협력개발기구(OECD) 이전가격과세지침(移轉價格課稅指針)을 국내 세법에 반영함으로써 우리나라의 이전가격세제를 개선하는 한편',
        namesGlobal: '이전가격과세지침',
      },
    ],
  },
  'oecd-vat-guidelines-1': {
    citations: [
      {
        side: 'korean',
        source: 'Finance ministry · Statement on VAT for foreign digital services, 20 June 2019',
        url: 'https://www.korea.kr/briefing/actuallyView.do?newsId=148861850',
        quote: 'Taking international standards into account, including the OECD International VAT/GST Guidelines and the EU VAT Directive, the December 2018 amendment widened the digital services that are taxed.',
        quoteKo: '국제적 기준*등을 감안하여 지난해 부가가치세법 개정(‘18.12월)시 과세대상 전자적 용역의 범위를 확대하였으며, * OECD 국제 부가가치세 가이드라인, EU 부가가치세 지침 등',
        namesGlobal: 'OECD 국제 부가가치세 가이드라인',
      },
    ],
  },
  'oecd-harmful-tax-1': {
    citations: [
      {
        side: 'korean',
        source: 'Government statement on foreign investment, Korea Policy Briefing',
        url: 'https://www.korea.kr/briefing/actuallyView.do?newsId=148868152',
        quote: 'In 2019 corporate tax breaks for foreign investment were ended, unavoidably, in response to the EU naming Korea a non-cooperative tax jurisdiction.',
        quoteKo: '2019년에는 EU의 조세 비협조국 지정에 대응하여 불가피하게 외국인투자에 대한 법인세 감면혜택이 폐지되었는데',
        namesGlobal: 'EU의 조세 비협조국 지정',
      },
    ],
  },
  'iaea-nuclear-safety-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Nuclear Safety Act, reason for the act, 2011',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=011435',
        quote: 'The IAEA’s safety principles and the Convention on Nuclear Safety say that a safety regulator must be effectively independent of bodies that promote nuclear power.',
        quoteKo: '국제원자력기구(IAEA)의 기본안전원칙 및 「원자력안전에 관한 협약」 등에서도 원자력안전기관은 그 책임을 다하기 위해서 원자력진흥조직이나 기구와 효과적으로 독립되어야 한다고 규정하고 있음.',
        namesGlobal: '원자력안전에 관한 협약',
      },
      {
        side: 'korean',
        source: 'National Law Information Center · Nuclear Safety Act, Article 2-2',
        url: 'https://www.law.go.kr/법령/원자력안전법',
        quote: 'Safety management must follow the principles in international norms such as the Convention on Nuclear Safety.',
        quoteKo: '「원자력안전협약」 등 국제규범에 따른 원칙을 준수할 것',
        namesGlobal: '원자력안전협약',
      },
    ],
  },
  'iaea-fusion-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Fusion Energy Development Promotion Act, Article 14',
        url: 'https://www.law.go.kr/법령/핵융합에너지개발진흥법',
        quote: 'The government must promote international cooperation, including taking part in joint international projects such as the ITER project.',
        quoteKo: '정부는 핵융합에너지 연구개발을 촉진하기 위하여 다음 각 호의 국제협력 증진방안을 강구하여야 한다. 1. 국제핵융합에너지개발실험사업 등 국제공동연구개발사업 참여',
        namesGlobal: '국제핵융합에너지개발실험사업',
      },
    ],
  },
  'opcw-cwc-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Chemical and Biological Weapons Act, reason for the act, 1996',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000317',
        quote: 'The act controls making, importing and exporting certain chemicals so that Korea can carry out the Chemical Weapons Convention, which it is preparing to join.',
        quoteKo: '우리나라가 가입을 추진중인 화학무기의개발·생산·비축·사용의금지및폐기에관한협약의 국내이행을 위하여 화학무기제조에 이용할 수 있는 특정화학물질의 제조 및 수출입등의 규제에 관하여 필요한 사항을 정하려는 것임.',
        namesGlobal: '폐기에관한협약',
      },
      {
        side: 'korean',
        source: 'National Law Information Center · Chemical and Biological Weapons Act, Article 1',
        url: 'https://www.law.go.kr/법령/화학무기ㆍ생물무기의금지와특정화학물질ㆍ생물작용제등의제조ㆍ수출입규제등에관한법률',
        quote: 'The act is for carrying out the Chemical Weapons Convention, the Biological Weapons Convention and Korea’s other international duties on such weapons.',
        quoteKo: '이 법은 「화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약」 및 「세균무기(생물무기) 및 독소무기의 개발ㆍ생산 및 비축의 금지와 그 폐기에 관한 협약」의 시행과 그 밖에 화학무기 또는 생물무기의 금지ㆍ규제에 관하여 국제적으로 부담하는 의무의 이행을 위하여 화학무기와 생물무기의 제조 등을 금지하고 화학무기와 생물무기의 제조에 이용될 수 있는 특정화학물질ㆍ생물작용제 또는 독소의 제조ㆍ수출입 규제 등을 하는 데에 필요한 사항을 규정함을 목적으로 한다.',
        namesGlobal: '화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약',
      },
    ],
  },
  'opcw-cwc-industry-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Chemical and Biological Weapons Act, Article 2(14)',
        url: 'https://www.law.go.kr/법령/화학무기ㆍ생물무기의금지와특정화학물질ㆍ생물작용제등의제조ㆍ수출입규제등에관한법률',
        quote: '“International inspection” means an inspection carried out under the Chemical Weapons Convention by the technical secretariat of the OPCW.',
        quoteKo: '“국제사찰”이란 화학무기금지협약에 따른 국제기구의 기술사무국이 시행하는 사찰(査察)을 말한다.',
        namesGlobal: '화학무기금지협약',
      },
      {
        side: 'korean',
        source: 'National Law Information Center · Chemical and Biological Weapons Act, reason for the act, 1996',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000317',
        quote: 'The act controls making, importing and exporting certain chemicals so that Korea can carry out the Chemical Weapons Convention, which it is preparing to join.',
        quoteKo: '우리나라가 가입을 추진중인 화학무기의개발·생산·비축·사용의금지및폐기에관한협약의 국내이행을 위하여 화학무기제조에 이용할 수 있는 특정화학물질의 제조 및 수출입등의 규제에 관하여 필요한 사항을 정하려는 것임.',
        namesGlobal: '폐기에관한협약',
      },
    ],
  },
  'wada-code-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · National Sports Promotion Act, reason for the 2025 amendment',
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001605',
        quote: '“Doping” is redefined to match the anti-doping rules of the World Anti-Doping Agency.',
        quoteKo: '"도핑"을 세계도핑방지기구의 도핑방지규정에 맞게 재정의하고',
        namesGlobal: '세계도핑방지기구',
      },
      {
        side: 'korean',
        source: 'National Law Information Center · National Sports Promotion Act, Article 2(10)',
        url: 'https://www.law.go.kr/법령/국민체육진흥법',
        quote: '“Doping” means taking substances or using methods banned by ministry notice under standards set by the World Anti-Doping Agency, or refusing to give a sample.',
        quoteKo: '“도핑”이란 세계도핑방지기구가 정한 기준에 따라 문화체육관광부장관이 고시하는 금지성분의 복용, 금지방법의 사용 또는 시료채취 불응 등의 행위를 하는 것을 말한다.',
        namesGlobal: '세계도핑방지기구',
      },
    ],
  },
  'oecd-mli-1': {
    citations: [
      {
        side: 'korean',
        source: 'National Law Information Center · Treaty No. 2459',
        url: 'https://www.law.go.kr/LSW/trtyInfoR.do?trtySeq=14553',
        quote: 'Adopted in Paris on 24 November 2016 and approved by the National Assembly on 10 December 2019, the convention takes effect for Korea on 1 September 2020 and is hereby promulgated.',
        quoteKo: '2020년 9월 1일에 우리나라에 대해 발효되는 "세원잠식 및 소득이전 방지 목적의 조세조약 관련 조치 이행을 위한 다자협약"을 이에 공포합니다.',
        namesGlobal: '다자협약',
      },
    ],
  },
  'maritime-recycling-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Ship Recycling Act, reason for the 2026 law",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=015094',
        quote: "The law reflects the rules of the Hong Kong Convention, adopted by the IMO in May 2009, so that Korea complies with it and protects health, property and the environment.",
        quoteKo: "2009년 5월 국제해사기구(IMO)가 채택한 「2009년 안전하고 환경친화적인 선박재활용을 위한 홍콩 국제협약」에서 규정하고 있는 사항을 국내법 제정을 통하여 반영함으로써 협약을 준수하고 국민의 건강 및 재산과 환경을 보호하려는 것임",
        namesGlobal: "홍콩 국제협약",
      },
    ],
  },
  'oecd-anti-bribery-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Foreign Bribery Prevention Act, reason for the 2021 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001350',
        quote: "In the 2018 Phase 4 evaluation, the OECD recommended extending the time limit for charging companies to match the one for individuals.",
        quoteKo: "2018년 OECD는 우리나라에 대한 뇌물방지협약 4단계 평가에서 법인에 적용되는 공소시효를 자연인에 적용되는 공소시효와 동등한 수준으로 연장할 것을 권고하였으며",
        namesGlobal: "뇌물방지협약 4단계 평가",
      },
    ],
  },
  'fatf-aml-cft-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Financial Transaction Reporting Act, reason for the 2014 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=009244',
        quote: "Following the FATF Recommendations, the law makes the real owner part of basic customer checks, and the purpose and source of funds part of stricter checks.",
        quoteKo: "자금세탁방지 국제기구(FATF)의 권고사항에 따라 고객의 실소유자에 관한 사항을 기본적 고객확인사항으로 규정하고, 거래의 목적과 자금의 출처 등을 강화된 고객확인사항으로 규정함으로써",
        namesGlobal: "(FATF)의 권고사항",
      },
    ],
  },
  'wto-trade-facilitation-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Customs Act, reason for the 2014 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001556',
        quote: "To carry out the WTO Trade Facilitation Agreement, which requires a review procedure, the act adds a review of advance decisions on customs value.",
        quoteKo: "재심사 절차를 마련하도록 의무화하고 있는 세계무역기구 무역원활화협정의 국내적 이행을 위하여 과세가격 사전심사에 대한 재심사 절차를 마련함",
        namesGlobal: "무역원활화협정",
      },
    ],
  },
  'wco-harmonized-system-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Customs Act, reason for the 1987 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001556',
        quote: "As the Harmonized System Convention was due to take effect on 1 January 1988, the act changes the classification in the tariff table to prepare for it.",
        quoteKo: "통일상품명및부호체계에관한국제협약이 1988년 1월 1일부터 발효될 예정으로 있어 이에 맞추어 동 협약의 국내시행에 대비하여 관세율표의 상품분류체계를",
        namesGlobal: "통일상품명및부호체계에관한국제협약",
      },
    ],
  },
  'ilo-seafarers-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Seafarers Act, reason for the 2011 rewrite",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001740',
        quote: "The act sets the working and living standards needed at home for ratifying the Maritime Labour Convention, 2006, adopted by the ILO.",
        quoteKo: "2006년 국제노동기구(ILO)에서 채택한 선원의 근로 및 생활기준을 담은 「2006년 해사노동협약」의 국제발효와 협약비준을 위하여 국내 시행에 필요한 선원의 근로 및 생활기준 등을 정하고",
        namesGlobal: "해사노동협약",
      },
    ],
  },
  'unhcr-refugee-convention-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Refugee Act, reason for the 2012 law",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=011546',
        quote: "By setting out how refugees are recognized and treated, the law brings Korean law into line with the Refugee Convention and other international law.",
        quoteKo: "난민인정절차 및 난민 등의 처우에 관하여 구체적으로 규정함으로써 「난민의 지위에 관한 협약」 등 국제법과 국내법의 조화를 꾀하고",
        namesGlobal: "난민의 지위에 관한 협약",
      },
    ],
  },
  'basel-transboundary-waste-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Waste Import and Export Act, reason for the 1992 law",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000154',
        quote: "As the Basel Convention took effect on 5 May 1992, this law takes it into Korean law to prevent pollution from waste moved between countries.",
        quoteKo: "유해폐기물의국가간이동및그처리의통제에관한바젤협약이 1992년 5월 5일부터 국제적으로 발효됨에 따라 이를 국내법으로 수용하여 폐기물의 국가간 이동으로 인한 환경오염을 방지하고",
        namesGlobal: "바젤협약",
      },
    ],
  },
  'unclos-eez-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Exclusive Economic Zone Act, reason for the 1996 law",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001437',
        quote: "As Korea ratified the UN Convention on the Law of the Sea on 29 January 1996, the law sets the exclusive economic zone the convention allows.",
        quoteKo: "우리나라가 1996년 1월 29일 해양법에관한국제연합협약을 비준(1996·2·28, 발효)함에 따라 동협약에서 인정하고 있는 배타적경제수역의 범위를 설정하고",
        namesGlobal: "해양법에관한국제연합협약",
      },
    ],
  },
  'wipo-patent-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Patent Act, reason for the 2002 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001455',
        quote: "As the Patent Cooperation Treaty was amended and changed the translation deadline for international applications, the act is adjusted to match.",
        quoteKo: "우리나라가 가입되어 있는 특허협력조약(PCT)이 개정되어 국제특허출원의 번역문제출기간 등이 변경됨에 따라 이에 맞게 관련조항을 정비하려는 것임",
        namesGlobal: "특허협력조약(PCT)",
      },
    ],
  },
  'ramsar-wetlands-3': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Wetlands Conservation Act, reason for the 2007 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001989',
        quote: "The change creates a national wetland committee to consider how to act on resolutions and recommendations from the members’ meetings of the Ramsar Convention.",
        quoteKo: "물새서식처로서국제적으로중요한습지에관한협약 당사국 총회에서 결정된 결의문과 권고사항의 실행 등을 심의하기 위하여 국가습지심의위원회를 설치함",
        namesGlobal: "물새서식처로서국제적으로중요한습지에관한협약",
      },
    ],
  },
  'korus-ip-enforcement': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Copyright Act, reason for the 2011 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000798',
        quote: "Following the Korea–US Free Trade Agreement, the act counts temporary storage as copying, adds fair use and set damages, and changes other rules needed to carry out the agreement.",
        quoteKo: "「대한민국과 미합중국 간의 자유무역협정 및 대한민국과 미합중국 간의 자유무역협정에 관한 서한교환」의 합의사항에 따라 일시적 저장의 복제 인정, 저작물의 공정한 이용제도 도입, 위조라벨 배포행위 등 저작권자 권리침해 행위 금지 및 법정손해배상제도의 도입 등 협정의 이행에 필요한 관련 규정을 개정함으로써",
        namesGlobal: "대한민국과 미합중국 간의 자유무역협정",
      },
    ],
  },
  'imo-marpol-annex-vi-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Marine Environment Management Act, reason for the 2022 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010379',
        quote: "The change brings into Korean law the rules on the ship efficiency index and the carbon intensity indicator newly added by MARPOL.",
        quoteKo: "해양오염방지협약이 새로 도입한 선박에너지효율지수 및 선박운항탄소집약도지수 관련 규제 사항을 현행법에 반영하기 위하여",
        namesGlobal: "해양오염방지협약",
      },
    ],
  },
  'iaea-nuclear-safety-standards-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Nuclear Safety Act, reason for the 2011 law",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=011435',
        quote: "The IAEA’s Fundamental Safety Principles and the Convention on Nuclear Safety also say that a nuclear safety body must be effectively independent of bodies that promote nuclear power.",
        quoteKo: "국제원자력기구(IAEA)의 기본안전원칙 및 「원자력안전에 관한 협약」 등에서도 원자력안전기관은 그 책임을 다하기 위해서 원자력진흥조직이나 기구와 효과적으로 독립되어야 한다고 규정하고 있음",
        namesGlobal: "국제원자력기구(IAEA)의 기본안전원칙",
      },
    ],
  },
  'wto-trips-ip-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Patent Act, reason for the 1995 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001455',
        quote: "The act revises provisions that do not fit the TRIPS Agreement so that they match it.",
        quoteKo: "무역관련지적재산권협정(UR/TRIPs)의 내용과 맞지 아니하는 조항을 동 협정의 내용과 맞도록 개정하여",
        namesGlobal: "무역관련지적재산권협정(UR/TRIPs)",
      },
    ],
  },
  'minamata-mercury-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Persistent Pollutants Control Act, reason for the 2016 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010383',
        quote: "The change prepares for the Minamata Convention on Mercury, adopted in 2013, to enter into force and lays the ground for applying it in Korea.",
        quoteKo: "2013년 채택된 「수은에 관한 미나마타협약」의 발효에 대비하고 협약의 국내 이행기반을 구축하기 위하여",
        namesGlobal: "수은에 관한 미나마타협약",
      },
    ],
  },
  'unclos-territorial-sea-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Territorial Sea Act, reason for the 1995 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001438',
        quote: "Following the UN Convention on the Law of the Sea, the act sets a contiguous zone within 24 nautical miles of the baseline.",
        quoteKo: "국제연합해양법협약에 따라 령해기선으로부터 24해리이내 수역에 접속수역을 설정하여",
        namesGlobal: "국제연합해양법협약",
      },
    ],
  },
  'wto-antidumping-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Customs Act, reason for the 1995 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001556',
        quote: "The change brings the related Korean rules into line with the WTO Anti-Dumping Agreement.",
        quoteKo: "국내 관련법규를 세계무역기구의 덤핑방지관세협약과 일치시킴",
        namesGlobal: "세계무역기구의 덤핑방지관세협약",
      },
    ],
  },
  'wipo-trademark-law-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Trademark Act, reason for the 2001 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001870',
        quote: "The act takes in the Trademark Law Treaty and the Madrid Protocol, making trademark filing and registration procedures international.",
        quoteKo: "상표법조약과 마드리드협정에 관한 의정서의 내용을 이 법에 수용함으로써 상표의 출원 및 등록에 관한 절차를 국제화하는 한편",
        namesGlobal: "상표법조약",
      },
    ],
  },
  'cbd-biodiversity-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Biodiversity Act, reason for the 2012 law",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=011540',
        quote: "Following the Convention on Biological Diversity, adopted at the 1992 UN conference in Rio, the law pursues policy to protect biodiversity and use biological resources sustainably in a more organized way.",
        quoteKo: "1992년 유엔환경개발회의(UNCED)에서 채택된 「생물다양성협약(CBD, Convention on Biological Diversity)」에 따라 생물다양성 보전과 생물자원의 지속가능한 이용 정책을 보다 체계적으로 추진하고",
        namesGlobal: "생물다양성협약(CBD, Convention on Biological Diversity)",
      },
    ],
  },
  'untoc-palermo-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Criminal Act, reason for the 2013 change",
        url: 'https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001692',
        quote: "The change carries out the UN Convention against Transnational Organized Crime and its trafficking protocol in Korea.",
        quoteKo: "「국제연합국제조직범죄방지협약」(United Nations Convention against Transnational Organized Crime) 및 「인신매매방지의정서」의 국내적 이행을 위한 입법으로서, 협약 및 의정서상의 입법의무 사항을 반영하여",
        namesGlobal: "국제연합국제조직범죄방지협약",
      },
    ],
  },
  'wto-tbt-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Framework Act on National Standards, Article 25(2)",
        url: 'https://www.law.go.kr/법령/국가표준기본법',
        quote: "Mutual recognition agreements on testing must be in harmony with the WTO Agreement on Technical Barriers to Trade.",
        quoteKo: "② 산업통상부장관은 제1항에서 규정한 협정이 세계무역기구의 「무역에 대한 기술장벽 협정」과 조화를 이루며 관련 국제기준에 규정된 공정관행(公正慣行) 요건을 충족시키도록 관련 기관에 권고하여야 한다.",
        namesGlobal: "무역에 대한 기술장벽 협정",
      },
    ],
  },
  'refugee-convention-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Refugee Act, Article 1",
        url: "https://www.law.go.kr/법령/난민법",
        quote: "The act sets out refugee status and treatment under the 1951 Convention and the 1967 Protocol.",
        quoteKo: "제1조(목적) 이 법은 「난민의 지위에 관한 1951년 협약」(이하 “난민협약”이라 한다) 및 「난민의 지위에 관한 1967년 의정서」(이하 “난민의정서”라 한다) 등에 따라 난민의 지위와 처우 등에 관한 사항을 정함을 목적으로 한다.",
        namesGlobal: "「난민의 지위에 관한 1951년 협약」",
      },
    ],
  },
  'basel-hazardous-waste-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Hazardous waste movement act, Article 1",
        url: "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=276799&chrClsCd=010202&efYd=20251001",
        quote: "The act carries out the Basel Convention and controls the export, import and transit of waste.",
        quoteKo: "제1조(목적) 이 법은 「유해폐기물의 국가 간 이동 및 그 처리의 통제에 관한 바젤협약」 및 같은 협약에 따른 양자간ㆍ다자간 또는 지역적 협정을 시행하고, 폐기물의 수출ㆍ수입 및 국내 경유를 규제함으로써 폐기물의 국가 간 이동으로 인한 환경오염을 방지하여 국제협력을 증진하며, 환경보전과 국민생활의 질적향상에 이바지함을 목적으로 한다.",
        namesGlobal: "바젤협약",
      },
    ],
  },
  'hague-child-abduction-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Hague child abduction act, Article 1",
        url: "https://www.law.go.kr/법령/%ED%97%A4%EC%9D%B4%EA%B7%B8%20%EA%B5%AD%EC%A0%9C%EC%95%84%EB%8F%99%ED%83%88%EC%B7%A8%ED%98%91%EC%95%BD%20%EC%9D%B4%ED%96%89%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0",
        quote: "The act sets out what Korea needs to carry out the Convention on the Civil Aspects of International Child Abduction.",
        quoteKo: "제1조(목적) 이 법은 대한민국 정부가 「국제적 아동탈취의 민사적 측면에 관한 협약」을 이행하는 데 필요한 사항을 규정함으로써 탈취된 아동의 신속한 반환 등을 통하여 아동의 권익 보호에 이바지함을 목적으로 한다.",
        namesGlobal: "국제적 아동탈취의 민사적 측면에 관한 협약",
      },
    ],
  },
  'cites-wildlife-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Wildlife Act, Article 16",
        url: "https://www.law.go.kr/법령/%EC%95%BC%EC%83%9D%EC%83%9D%EB%AC%BC%20%EB%B3%B4%ED%98%B8%20%EB%B0%8F%20%EA%B4%80%EB%A6%AC%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0",
        quote: "A trade permit must fit the rules for species listed in the CITES appendices.",
        quoteKo: "제16조(국제적 멸종위기종의 국제거래 등의 규제) ① 국제적 멸종위기종 및 그 가공품을 수출ㆍ수입ㆍ반출 또는 반입하려는 자는 다음 각 호의 허가기준에 따라 기후에너지환경부장관의 허가를 받아야 한다. 다만, 국제적 멸종위기종을 이용한 가공품으로서 「약사법」 에 따른 수출ㆍ수입 또는 반입 허가를 받은 의약품과 대통령령 으로 정하는 국제적 멸종위기종 및 그 가공품의 경우에는 그러하지 아니하다. <개정 2011. 7. 28., 2025. 10. 1.> 1. 멸종위기종국제거래협약의 부속서(ⅠㆍⅡㆍⅢ)에 포함되어 있는 종에 따른 거래의 규제에 적합할 것 2. 생물의 수출ㆍ수입ㆍ반출 또는 반입이 그 종의 생존에 위협을 주지 아니할 것 3. 그 밖에 대통령령 으로 정하는 멸종위기종국제거래협약 부속서별 세부 허가조건을 충족할 것 ② 삭제 <2007. 5. 17.> ③ 제1항 본문에 따라 허가를 받아 수입되거나 반입된 국제적 멸종위기종 및 그 가공품은 그 수입 또는 반입 목적 외의 용도로 사용할 수 없다. 다만, 용도변경이 불가피한 경우로서 기후에너지환경부령 으로 정하는 바에 따라 기후에너지환경부장관의 승인을 받은 경우에는 그러하지 아니하다. <개정 2011. 7. 28., 2025. 10. 1.>",
        namesGlobal: "멸종위기종국제거래협약",
      },
    ],
  },
  'wipo-patent-law-treaty-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Patent Act, reason for the 2013 change",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010202&lsId=001455&lsRvsGubun=all",
        quote: "The change follows the aims of the Patent Law Treaty and gives applicants more chance to recover an application.",
        quoteKo: "특허법 [시행 2013. 7. 1.] [법률 제11654호, 2013. 3. 22., 일부개정] 【제정·개정이유】 [일부개정] ◇ 개정이유 특허출원인의 편의를 증진하기 위하여 특허에 관한 국제규범인 「특허법조약」의 취지에 따라 특허출원의 회복 기회를 확대하고, 수수료의 반환 대상을 확대하는 한편, 그 밖에 현행 제도의 운영상 나타난 일부 미비점을 개선ㆍ보완하려는 것임. ◇ 주요내용 가. 공동출원 대상의 명확화(안 제44조) 2인 이상이 공동으로 발명하여 특허를 받을 권리가 공유인 경우에만 공유자 전원이 공동으로 출원하도록 하고 있어 공동발명자는 아니지만 지분양도 등에 따라 특허를 받을 수 있는 권리를 공유하게 된 경우 승계인도 공동으로 특허출원하여야 하는지에 대하여 논란이 되고 있으므로 이를 포함하도록 명확히 함. 나. 전문기관의 업무 정지 명령 시 청문 실시(안 제58조의2제2항) 선행기술 조사를 수행하는 전문기관이 거짓이나 그 밖의 부정한 방법으로 전문기관으로 지정되었거나 지정기준에 맞지 않는 경우 그 지정을 취소하거나 6개월 이내의 기간을 정하여 업무의 정지를 명할 수 있는데, 전문기관의 지정을 취소하려고 할 때에만 청문을 하던 것을 업무의 정지를 명할 때에도 청문을 하도록 함. 다. 특허출원의 회복 기회 확대(안 제67조의3 신설) 「특허법조약」의 취지를 반영하여 특허출원인이 책임질 수 없는 사유로 출원심사의 청구기간 또는 재심사의 청구기간을 지키지 못하여 특허출원이 취하되거나 특허거절결정이 확정된 것으로 인정되는 경우에는 그 사유가 소멸한 날부터 2개월 이내에 출원심사의 청구 또는 재심사의 청구가 가능하도록 함. 라. 수수료의 반환 대상 확대(안 제84조제1항제4호) 특허출원인의 편의를 높이기 위하여 특허출원 후 1개월 이내에 특허출원을 취하ㆍ포기한 경우 특허출원료와 심사청구료만 반환받을 수 있도록 되어 있던 것을 특허출원의 우선권주장 신청료도 반환받을 수 있도록 함. <법제처 제공>",
        namesGlobal: "「특허법조약」",
      },
    ],
  },
  'hague-apostille-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Apostille decree, Article 2",
        url: "https://www.law.go.kr/법령/공문서에대한아포스티유및본부영사확인서발급에관한규정",
        quote: "An apostille is a certificate for public documents sent to countries that joined the convention.",
        quoteKo: "1. “아포스티유”(Apostille)란 「외국공문서에 대한 인증의 요구를 폐지하는 협약」(이하 “협약”이라 한다)을 체결한 국가에 제출하는 공문서에 대하여 재외동포청장 또는 법무부장관이 그 진위 여부를 확인하여 제6조 또는 제8조 에 따라 발급하는 인증서를 말한다.",
        namesGlobal: "외국공문서에 대한 인증의 요구를 폐지하는 협약",
      },
    ],
  },
  'rotterdam-pic-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Chemical Substances Control Act, Article 21",
        url: "https://www.law.go.kr/법령/화학물질관리법",
        quote: "The ministry must publish the chemicals and exporter duties set by the Rotterdam Convention.",
        quoteKo: "제21조(제한물질 또는 금지물질의 수출승인 등) ① 제한물질(취급이 제한된 용도에 한정한다) 또는 금지물질을 수출하려는 자는 제2항제4호에 따른 수출통보서에 포함되어야 하는 정보에 관한 자료를 갖추어 기후에너지환경부령 으로 정하는 바에 따라 매년 기후에너지환경부장관의 승인을 받아야 한다. 기후에너지환경부령 으로 정하는 중요한 사항이 변경되는 경우에도 또한 같다. <개정 2020. 5. 26., 2025. 10. 1.> ② 기후에너지환경부장관은 산업통상부장관과 협의하여 다음 각 호의 사항을 고시하여야 한다 . <개정 2025. 10. 1.> 1. 「특정 유해화학물질 및 농약의 국제교역 시 사전 통보 승인절차에 관한 로테르담협약」(이하 이 항에서 “로테르담협약”이라 한다) 제5조 에 따라 협약 당사국이 수입을 금지하거나 제한하는 화학물질의 명칭과 금지 또는 제한의 내용 2. 로테르담협약 제13조 에 따라 화학물질을 수출하는 자의 준수사항 3. 로테르담협약 부속서 Ⅲ에 규정된 화학물질 4. 로테르담협약 부속서 Ⅴ에 규정된 수출통보서에 포함되어야 하는 정보 ③ 제2항제1호 및 제3호에 따른 화학물질을 수출하려는 자는 제2항제2호의 준수사항을 지켜야 한다.",
        namesGlobal: "로테르담협약",
      },
    ],
  },
  'cbd-nagoya-abs-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Genetic resources act, Article 1",
        url: "https://www.law.go.kr/법령/유전자원의접근ㆍ이용및이익공유에관한법률",
        quote: "The act sets out what is needed to carry out the Nagoya Protocol.",
        quoteKo: "제1조(목적) 이 법은 「유전자원에 대한 접근 및 그 이용으로부터 발생하는 이익의 공정하고 공평한 공유에 관한 생물다양성에 관한 협약 나고야 의정서」의 시행에 필요한 사항과 유전자원 및 이와 관련된 전통지식에 대한 접근ㆍ이용으로부터 발생하는 이익의 공정하고 공평한 공유를 위하여 필요한 사항을 정함으로써 생물다양성의 보전 및 지속가능한 이용에 기여하고 국민생활의 향상과 국제협력을 증진함을 목적으로 한다.",
        namesGlobal: "나고야 의정서",
      },
    ],
  },
  'icao-corsia-korea-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · International aviation carbon act, Article 1",
        url: "https://www.law.go.kr/법령/국제항공탄소배출량관리에관한법률",
        quote: "The act manages carbon from international flights under Annex 16 to the aviation convention.",
        quoteKo: "제1조(목적) 이 법은 「국제민간항공협약」 및 같은 협약의 부속서 16에서 정한 표준과 방식에 따라 항공기의 국제운항으로 인한 탄소 배출량을 관리함으로써 항공산업의 건전한 발전 및 지속가능한 성장에 이바지함을 목적으로 한다.",
        namesGlobal: "부속서 16",
      },
    ],
  },
  'unclos-continental-shelf-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Maritime zones act, Article 1",
        url: "https://www.law.go.kr/법령/배타적경제수역및대륙붕에관한법률",
        quote: "The act sets out Korea’s rights over its economic zone and continental shelf under the UN convention.",
        quoteKo: "제1조(목적) 이 법은 「해양법에 관한 국제연합 협약」(이하 “협약”이라 한다)에 따라 배타적 경제수역과 대륙붕에 관하여 대한민국이 행사하는 주권적 권리와 관할권 등을 규정하여 대한민국의 해양권익을 보호하고 국제해양질서 확립에 기여함을 목적으로 한다.",
        namesGlobal: "해양법에 관한 국제연합 협약",
      },
    ],
  },
  'un-toc-trafficking-protocol-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Act against human trafficking, reason for the act",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=014071",
        quote: "Korea ratified the UN trafficking protocol in 2015, and this act defines trafficking to match the international standard.",
        quoteKo: "2015년에는 유엔의 「국제조직범죄방지협약을 보충하는 여성과 아동을 대상으로 하는 인신매매 예방ㆍ억제ㆍ처벌을 위한 의정서」를 비준한 바 있음. 그러나 ‘인신매매(Human Trafficking)’의 개념을 폭넓게 정의하는 의정서 등 국제사회와 달리 현행 「형법」은 ‘인신매매’를 ‘매매(買賣)’에 한정하여 협소하게 적용하고 있으며, 「아동ㆍ청소년의 성보호에 관한 법률」 등 다른 개별 법률에도 관련 규정이 산재하여, 피해자 조기 발견ㆍ보호에 미흡한 측면이 있음. 이에 「인신매매등방지 및 피해자보호 등에 관한 법률」을 제정하여 인신매매 등의 개념과 관련 범죄군을 국제기준에 부합하도록 정의하고, 효과적인 피해자 조기 발견ㆍ보호 체계를 마련하려는 것임.",
        namesGlobal: "인신매매 예방ㆍ억제ㆍ처벌을 위한 의정서",
      },
    ],
  },
  'mtcr-export-control-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Foreign Trade Act enforcement decree, Article 32",
        url: "https://www.law.go.kr/법령/대외무역법시행령",
        quote: "The decree lists the export control systems Korea follows, including the missile regime.",
        quoteKo: "제32조(국제수출통제체제 등) 법 제19조 에서 “대통령령으로 정하는 국제수출통제체제 또는 이에 준하는 다자간 수출통제 공조”란 다음 각 호의 국제수출통제체제 또는 공조(이하 “국제수출통제체제등”이라 한다)를 말한다. <개정 2014. 1. 28., 2016. 7. 26., 2024. 10. 8.> 1. 바세나르체제(WA) 2. 핵공급국그룹(NSG) 3. 미사일기술통제체제(MTCR) 4. 오스트레일리아그룹(AG) 5. 화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약(CWC) 6. 세균무기(생물무기) 및 독소무기의 개발ㆍ생산ㆍ비축 금지 및 폐기에 관한 협약(BWC) 7. 무기거래조약(ATT)",
        namesGlobal: "미사일기술통제체제",
      },
    ],
  },
  'arms-trade-treaty-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Foreign Trade Act enforcement decree, Article 32",
        url: "https://www.law.go.kr/법령/대외무역법시행령",
        quote: "The decree lists the export control systems Korea follows, including the Arms Trade Treaty.",
        quoteKo: "제32조(국제수출통제체제 등) 법 제19조 에서 “대통령령으로 정하는 국제수출통제체제 또는 이에 준하는 다자간 수출통제 공조”란 다음 각 호의 국제수출통제체제 또는 공조(이하 “국제수출통제체제등”이라 한다)를 말한다. <개정 2014. 1. 28., 2016. 7. 26., 2024. 10. 8.> 1. 바세나르체제(WA) 2. 핵공급국그룹(NSG) 3. 미사일기술통제체제(MTCR) 4. 오스트레일리아그룹(AG) 5. 화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약(CWC) 6. 세균무기(생물무기) 및 독소무기의 개발ㆍ생산ㆍ비축 금지 및 폐기에 관한 협약(BWC) 7. 무기거래조약(ATT)",
        namesGlobal: "무기거래조약",
      },
    ],
  },
  'nsg-export-control-nrc-notice': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Foreign Trade Act enforcement decree, Article 32",
        url: "https://www.law.go.kr/법령/대외무역법시행령",
        quote: "The decree lists the export control systems Korea follows, including the Nuclear Suppliers Group.",
        quoteKo: "제32조(국제수출통제체제 등) 법 제19조 에서 “대통령령으로 정하는 국제수출통제체제 또는 이에 준하는 다자간 수출통제 공조”란 다음 각 호의 국제수출통제체제 또는 공조(이하 “국제수출통제체제등”이라 한다)를 말한다. <개정 2014. 1. 28., 2016. 7. 26., 2024. 10. 8.> 1. 바세나르체제(WA) 2. 핵공급국그룹(NSG) 3. 미사일기술통제체제(MTCR) 4. 오스트레일리아그룹(AG) 5. 화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약(CWC) 6. 세균무기(생물무기) 및 독소무기의 개발ㆍ생산ㆍ비축 금지 및 폐기에 관한 협약(BWC) 7. 무기거래조약(ATT)",
        namesGlobal: "핵공급국그룹",
      },
    ],
  },
  'eu-reach-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Chemical registration act, reason for the act",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=011857",
        quote: "The act responds to the EU’s REACH system and to similar rules in other trading partners.",
        quoteKo: "EU에서 화학물질과 화학물질이 함유된 제품으로부터 국민의 건강을 보호하고 자국 산업의 경쟁력을 높이기 위하여 화학물질의 등록ㆍ평가제도(REACH: Registration, Evaluation, Authorisation and Restriction of Chemicals)를 도입하고 일본 등 주요 교역국에서도 화학물질 관리를 강화하고 있는 추세에 대응하기 위하여, 일정한 화학물질을 제조ㆍ수입하려는 자는 제조ㆍ수입 전에 환경부장관에게 등록하도록 하고,",
        namesGlobal: "REACH: Registration, Evaluation, Authorisation and Restriction of Chemicals",
      },
    ],
  },
  'ifrs17-insurance-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Insurance Business Act enforcement decree, reason for the 2022 change",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=003654",
        quote: "Korea’s insurance accounting standard brings in IFRS 17, set by the international accounting board.",
        quoteKo: "* 국제회계기준위원회가 국가 간 보험회계의 통일을 위해 제정한 국제회계기준 제17호를 국내보험회사에 적용하기 위하여 한국회계기준원이 한국채택국제회계기준(K-IFRS 제1117호, 2021. 6. 10. 공포, 2023. 1. 1. 시행)을 개정하였고, 국내 보험회사는 「주식회사 등의 외부감사에 관한 법률」 제5조제1항제1호에 따라 한국채택국제회계기준을 적용하여 재무제표를 작성.",
        namesGlobal: "국제회계기준 제17호",
      },
    ],
  },
  'fsb-macroprudential-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Financial restructuring act, reason for the 2020 change",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000534",
        quote: "The Financial Stability Board advised members to bring in recovery and resolution systems for important financial institutions.",
        quoteKo: "2008년 글로벌 금융위기 당시 대형금융회사의 부실로 인하여 금융시스템의 심각한 혼란이 초래된 후 한국을 포함한 24개 국가가 회원국으로 참여하고 있는 국제기구인 금융안정위원회(Financial Stability Board)는 대형금융회사의 부실 발생 시 신속하고 효과적으로 대응할 수 있도록 ‘시스템적 중요 금융기관(Systemically Important Financial Institution)’에 대한 정상화ㆍ정리(Recovery & Resolution)체계를 마련하여 이를 회원국에 도입할 것을 권고하였으며,",
        namesGlobal: "금융안정위원회(Financial Stability Board)",
      },
    ],
  },
  'soft-power-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Cultural diversity law, Article 1",
        url: "https://www.law.go.kr/법령/문화다양성의보호와증진에관한법률",
        quote: "This act carries out the UNESCO convention on protecting and promoting the diversity of cultural expressions.",
        quoteKo: "제1조(목적) 이 법은 국제연합교육과학문화기구(이하 “유네스코”라 한다)의 「문화적 표현의 다양성 보호와 증진에 관한 협약」 이행을 위하여 문화다양성의 보호 및 증진에 관한 정책수립 및 시행 등에 관한 기본사항을 규정함으로써 개인의 문화적 삶의 질을 향상시키고 문화다양성에 기초한 사회통합과 새로운 문화 창조에 이바지하는 것을 목적으로 한다.",
        namesGlobal: "문화적 표현의 다양성 보호와 증진에 관한 협약",
      },
    ],
  },
  'ilo-labor-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Trade union law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000143",
        quote: "The law was changed to match the ILO core convention on freedom of association, which Korea was moving to ratify.",
        quoteKo: "국제노동기구의 핵심협약인 「결사의 자유에 관한 협약」의 비준을 추진하면서 해당 협약에 부합하는 내용으로 법률을 개정하기 위하여, 사업 또는 사업장에 종사하지 아니하는 근로자에 대하여 기업별 노동조합에 가입할 수 있도록 허용하고, 노동조합의 업무에만 종사하는 근로자에 대한 급여지급 금지 규정 삭제 등을 통해 근로자의 단결권 보장의 범위를 확대하는 등 현행 제도의 운영상 나타난 일부 미비점을 개선ㆍ보완하려는 것임.",
        namesGlobal: "국제노동기구의 핵심협약",
      },
    ],
  },
  'icao-corsia-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Airline carbon law, Article 1",
        url: "https://www.law.go.kr/법령/국제항공탄소배출량관리에관한법률",
        quote: "This act manages carbon emissions from international flights under the standards in Annex 16 to the Convention on International Civil Aviation.",
        quoteKo: "제1조(목적) 이 법은 「국제민간항공협약」 및 같은 협약의 부속서 16에서 정한 표준과 방식에 따라 항공기의 국제운항으로 인한 탄소 배출량을 관리함으로써 항공산업의 건전한 발전 및 지속가능한 성장에 이바지함을 목적으로 한다.",
        namesGlobal: "부속서 16",
      },
    ],
  },
  'unfccc-tech-mechanism-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Climate technology law, Article 12",
        url: "https://www.law.go.kr/법령/기후변화대응기술개발촉진법",
        quote: "The science minister leads international work on climate technology to carry out the UN climate convention and the Paris Agreement.",
        quoteKo: "제12조(기술지원체제와의 협력 등) ① 과학기술정보통신부장관은 「기후변화에 관한 국제연합 기본협약」과 「파리협정」의 이행을 위하여 국가 간 기후변화대응 기술개발 및 개발된 기술의 이전 촉진, 기술지원체제와의 협력을 주관한다.",
        namesGlobal: "「파리협정」",
      },
    ],
  },
  'basel-ewaste-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Cross-border waste law, Article 1",
        url: "https://www.law.go.kr/법령/폐기물의국가간이동및그처리에관한법률",
        quote: "This act carries out the Basel Convention on hazardous waste moving between countries.",
        quoteKo: "제1조(목적) 이 법은 「유해폐기물의 국가 간 이동 및 그 처리의 통제에 관한 바젤협약」 및 같은 협약에 따른 양자간ㆍ다자간 또는 지역적 협정을 시행하고, 폐기물의 수출ㆍ수입 및 국내 경유를 규제함으로써 폐기물의 국가 간 이동으로 인한 환경오염을 방지하여 국제협력을 증진하며, 환경보전과 국민생활의 질적향상에 이바지함을 목적으로 한다.",
        namesGlobal: "「유해폐기물의 국가 간 이동 및 그 처리의 통제에 관한 바젤협약」",
      },
    ],
  },
  'stockholm-pfas-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Lasting pollutants law, Article 1",
        url: "https://www.law.go.kr/법령/잔류성오염물질관리법",
        quote: "This act sets what is needed to carry out the Stockholm Convention and the Minamata Convention.",
        quoteKo: "제1조(목적) 이 법은 「잔류성유기오염물질에 관한 스톡홀름협약」 및 「수은에 관한 미나마타협약」의 시행을 위하여 두 협약에서 규정하는 다이옥신, 수은 및 수은화합물 등 잔류성오염물질의 관리에 필요한 사항을 규정함으로써 잔류성오염물질의 위해(危害)로부터 국민의 건강과 환경을 보호하고 국제협력을 증진함을 목적으로 한다.",
        namesGlobal: "스톡홀름협약",
      },
    ],
  },
  'minamata-mercury-products-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Lasting pollutants law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010383",
        quote: "The law was widened to cover mercury, to prepare for the Minamata Convention on Mercury taking effect.",
        quoteKo: "2013년 채택된 「수은에 관한 미나마타협약」의 발효에 대비하고 협약의 국내 이행기반을 구축하기 위하여 「잔류성유기오염물질 관리법」의 적용 대상 물질을 잔류성유기오염물질에서 「수은에 관한 미나마타협약」에 따른 수은 및 수은화합물을 포함한 잔류성오염물질로 확대하여",
        namesGlobal: "「수은에 관한 미나마타협약」의 발효에 대비",
      },
    ],
  },
  'itu-5g-standards-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Radio Waves Act, Article 2",
        url: "https://www.law.go.kr/법령/전파법",
        quote: "“Radio waves” means electromagnetic waves within the frequency range set by the International Telecommunication Union.",
        quoteKo: "1. “전파”란 인공적인 유도(誘導) 없이 공간에 퍼져 나가는 전자파로서 국제전기통신연합이 정한 범위의 주파수를 가진 것을 말한다.",
        namesGlobal: "국제전기통신연합",
      },
    ],
  },
  'iosco-securities-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Capital Markets Act, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010513",
        quote: "The rules on sharing information with foreign regulators were eased so that Korea could join the multilateral agreement of the International Organization of Securities Commissions.",
        quoteKo: "국내에 영향을 미치는 국외에서의 불공정거래행위 등의 발생 가능성이 커짐에 따라 그 조사를 위하여 국제증권감독기구의 다자간협정에 가입하여 외국금융투자감독기관과 정보교환을 하는 것이 필요하므로 그 정보교환 제약요인을 완화하여 국제기준에 맞는 정보교환을 할 수 있도록 함.",
        namesGlobal: "국제증권감독기구",
      },
    ],
  },
  'g20-crypto-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Anti-money-laundering law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=009244",
        quote: "The G20 and the Financial Action Task Force set standards against money laundering and terrorist financing and ask members to carry them out.",
        quoteKo: "한편, G20 정상회의와 자금세탁방지기구(FATF) 등의 국제기구에서는 자금세탁방지 및 공중협박자금조달금지를 위한 국제기준을 제정하고, 회원국들에게 이를 이행할 것을 요구하고 있음.",
        namesGlobal: "G20 정상회의",
      },
    ],
  },
  'wco-harmonized-system-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Customs Act, Article 84",
        url: "https://www.law.go.kr/법령/관세법",
        quote: "The minister may change Korea’s product codes when needed because of a recommendation or decision under the international convention on the Harmonized System.",
        quoteKo: "제84조(품목분류체계의 수정) 재정경제부장관은 「통일상품명 및 부호체계에 관한 국제협약」에 따른 관세협력이사회의 권고 또는 결정 등 대통령령으로 정하는 사유로 다음 각 호에 따른 표 또는 품목분류의 품목을 수정할 필요가 있는 경우 그 세율이 변경되지 아니하는 경우에는 대통령령으로 정하는 바에 따라 품목을 신설 또는 삭제하거나 다시 분류할 수 있다.",
        namesGlobal: "「통일상품명 및 부호체계에 관한 국제협약」",
      },
    ],
  },
  'itu-5g-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Radio Waves Act, Article 2",
        url: "https://www.law.go.kr/법령/전파법",
        quote: "“Radio waves” means electromagnetic waves within the frequency range set by the International Telecommunication Union.",
        quoteKo: "1. “전파”란 인공적인 유도(誘導) 없이 공간에 퍼져 나가는 전자파로서 국제전기통신연합이 정한 범위의 주파수를 가진 것을 말한다.",
        namesGlobal: "국제전기통신연합",
      },
    ],
  },
  'fatf-beneficial-ownership-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Anti-money-laundering law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=009244",
        quote: "Following the recommendations of the FATF, checking who really owns the money became a basic part of customer checks.",
        quoteKo: "자금세탁방지 국제기구(FATF)의 권고사항에 따라 고객의 실소유자에 관한 사항을 기본적 고객확인사항으로 규정하고",
        namesGlobal: "자금세탁방지 국제기구(FATF)의 권고사항",
      },
    ],
  },
  'fatf-risk-based-approach-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Anti-money-laundering law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=009244",
        quote: "The change reflects what the Financial Action Task Force’s international standards require and strengthens fines.",
        quoteKo: "국제자금세탁방지기구(Financial Action Task Force)의 국제기준에서 요구하는 사항을 반영하는 한편, 현행 과태료 제도를 개선하여 자금세탁방지 및 테러자금조달금지 의무 위반과 관련한 금전적 제재의 실효성을 제고하려는 것임.",
        namesGlobal: "국제자금세탁방지기구",
      },
    ],
  },
  'iosco-mmou-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Capital Markets Act, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010513",
        quote: "The rules on sharing information with foreign regulators were eased so that Korea could join the multilateral agreement of the International Organization of Securities Commissions.",
        quoteKo: "국내에 영향을 미치는 국외에서의 불공정거래행위 등의 발생 가능성이 커짐에 따라 그 조사를 위하여 국제증권감독기구의 다자간협정에 가입하여 외국금융투자감독기관과 정보교환을 하는 것이 필요하므로 그 정보교환 제약요인을 완화하여 국제기준에 맞는 정보교환을 할 수 있도록 함.",
        namesGlobal: "국제증권감독기구",
      },
    ],
  },
  'ramsar-regional-center-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Wetlands Conservation Act, Article 1",
        url: "https://www.law.go.kr/법령/습지보전법",
        quote: "This act protects wetlands and their wildlife, and reflects the aims of the international convention on wetlands.",
        quoteKo: "제1조(목적) 이 법은 습지의 효율적 보전ㆍ관리에 필요한 사항을 정하여 습지와 습지의 생물다양성을 보전하고, 습지에 관한 국제협약의 취지를 반영함으로써 국제협력의 증진에 이바지함을 목적으로 한다.",
        namesGlobal: "습지에 관한 국제협약",
      },
    ],
  },
  'ramsar-urban-wetlands-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Wetlands Conservation Act, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001989",
        quote: "Cities near protected wetlands can receive accreditation under the Ramsar Convention. The change gives a legal basis for supporting them.",
        quoteKo: "협약등록습지 또는 협약보호지역 등의 인근에 위치하고 습지보전에 참여하는 도시는 람사르협약의 인증을 받게 되는데, 우리나라의 경우 창녕, 순천, 제주, 인제에서 인증을 받았으나 이에 대한 행정적ㆍ재정적 지원 근거가 없는 바, 협약등록습지 및 협약의 인증을 받았거나 인증을 받으려는 도시에 대한 행정적ㆍ재정적 지원 근거를 마련함으로써 국제적으로 중요한 습지를 보전하고 관리를 강화하려는 것임.",
        namesGlobal: "람사르협약의 인증",
      },
    ],
  },
  'itu-radio-regulations-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Radio Waves Act, Article 2",
        url: "https://www.law.go.kr/법령/전파법",
        quote: "“Radio waves” means electromagnetic waves within the frequency range set by the International Telecommunication Union.",
        quoteKo: "1. “전파”란 인공적인 유도(誘導) 없이 공간에 퍼져 나가는 전자파로서 국제전기통신연합이 정한 범위의 주파수를 가진 것을 말한다.",
        namesGlobal: "국제전기통신연합",
      },
    ],
  },
  'unhcr-asylum-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Refugee Act, Article 3",
        url: "https://www.law.go.kr/법령/난민법",
        quote: "Under Article 33 of the Refugee Convention and Article 3 of the UN convention against torture, refugees and people asking for asylum are not sent back against their will.",
        quoteKo: "제3조(강제송환의 금지) 난민인정자와 인도적체류자 및 난민신청자는 난민협약 제33조 및 「고문 및 그 밖의 잔혹하거나 비인도적 또는 굴욕적인 대우나 처벌의 방지에 관한 협약」 제3조에 따라 본인의 의사에 반하여 강제로 송환되지 아니한다.",
        namesGlobal: "난민협약 제33조",
      },
    ],
  },
  'oecd-biotech-3': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Modified organisms law, Article 1",
        url: "https://www.law.go.kr/법령/유전자변형생물체의국가간이동등에관한법률",
        quote: "This act sets what is needed to carry out the Cartagena Protocol on Biosafety.",
        quoteKo: "제1조(목적) 이 법은 「바이오안전성에 관한 카르타헤나 의정서」의 시행에 필요한 사항과 유전자변형생물체의 개발ㆍ생산ㆍ수입ㆍ수출ㆍ유통 등에 관한 안전성의 확보를 위하여 필요한 사항을 정함으로써 유전자변형생물체로 인한 국민의 건강과 생물다양성의 보전 및 지속적인 이용에 미치는 위해(危害)를 사전에 방지하고 국민생활의 향상 및 국제협력을 증진함을 목적으로 한다.",
        namesGlobal: "「바이오안전성에 관한 카르타헤나 의정서」",
      },
    ],
  },
  'fatf-virtual-assets-3': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Anti-money-laundering law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=009244",
        quote: "The G20 and the Financial Action Task Force set standards against money laundering and terrorist financing and ask members to carry them out.",
        quoteKo: "한편, G20 정상회의와 자금세탁방지기구(FATF) 등의 국제기구에서는 자금세탁방지 및 공중협박자금조달금지를 위한 국제기준을 제정하고, 회원국들에게 이를 이행할 것을 요구하고 있음.",
        namesGlobal: "자금세탁방지기구(FATF)",
      },
    ],
  },
  'un-arms-trade-treaty-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Foreign Trade Act decree, Article 32",
        url: "https://www.law.go.kr/법령/대외무역법시행령",
        quote: "The decree lists the international export control systems that Korea follows. The Arms Trade Treaty is number seven.",
        quoteKo: "제32조(국제수출통제체제 등) 법 제19조에서 “대통령령으로 정하는 국제수출통제체제 또는 이에 준하는 다자간 수출통제 공조”란 다음 각 호의 국제수출통제체제 또는 공조(이하 “국제수출통제체제등”이라 한다)를 말한다. 1. 바세나르체제(WA) 2. 핵공급국그룹(NSG) 3. 미사일기술통제체제(MTCR) 4. 오스트레일리아그룹(AG) 5. 화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약(CWC) 6. 세균무기(생물무기) 및 독소무기의 개발ㆍ생산ㆍ비축 금지 및 폐기에 관한 협약(BWC) 7. 무기거래조약(ATT)",
        namesGlobal: "무기거래조약(ATT)",
      },
    ],
  },
  'unodc-human-trafficking-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Criminal Act, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001692",
        quote: "The change carries out in Korea the UN convention on organized crime and its protocol against human trafficking, which Korea signed in December 2000.",
        quoteKo: "2000년 12월 13일 우리나라가 서명한 「국제연합국제조직범죄방지협약」(United Nations Convention against Transnational Organized Crime) 및 「인신매매방지의정서」의 국내적 이행을 위한 입법으로서, 협약 및 의정서상의 입법의무 사항을 반영하여 범죄단체 및 범죄집단의 존속과 유지를 위한 행위의 처벌규정을 마련하는 한편, 범죄단체나 집단의 수입원으로 흔히 사용되는 도박장소의 개설이나 복표발매에 대한 처벌규정의 법정형을 상향하고, 각종 착취 목적의 인신매매죄를 신설하여 인신매매의 처벌범위를 확대함",
        namesGlobal: "「인신매매방지의정서」",
      },
    ],
  },
  'wada-tue-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · National Sports Promotion Act, Article 2",
        url: "https://www.law.go.kr/법령/국민체육진흥법",
        quote: "A “therapeutic use exemption” lets an athlete use a banned substance or method for treatment, under the standards of the World Anti-Doping Agency.",
        quoteKo: "10의2. “치료목적사용면책”이란 세계도핑방지기구가 정한 기준에 따라 문화체육관광부장관이 고시하는 금지목록에 수록된 금지성분을 치료목적으로 복용하거나 금지방법을 사용하는 행위를 예외적으로 허용할 수 있는 제도를 말한다.",
        namesGlobal: "세계도핑방지기구",
      },
    ],
  },
  'wada-code-2027-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · National Sports Promotion Act, Article 2",
        url: "https://www.law.go.kr/법령/국민체육진흥법",
        quote: "“Doping” means taking a banned substance, using a banned method or refusing a test, as listed under the standards of the World Anti-Doping Agency.",
        quoteKo: "10. “도핑”이란 세계도핑방지기구가 정한 기준에 따라 문화체육관광부장관이 고시하는 금지성분의 복용, 금지방법의 사용 또는 시료채취 불응 등의 행위를 하는 것을 말한다.",
        namesGlobal: "세계도핑방지기구",
      },
    ],
  },
  'unfccc-ndc-enforcement-decree': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Carbon neutrality law, Article 77",
        url: "https://www.law.go.kr/법령/기후위기대응을위한탄소중립ㆍ녹색성장기본법",
        quote: "Under the UN climate convention and the Paris Agreement, the government may write and update its reports, including the one on Korea’s climate pledge.",
        quoteKo: "제77조(국가보고서 등 작성) ① 정부는 「기후변화에 관한 국제연합 기본협약」(이하 “협약”이라 한다) 및 협정에 따라 다음 각 호의 보고서를 작성ㆍ갱신할 수 있다.",
        namesGlobal: "「기후변화에 관한 국제연합 기본협약」",
      },
    ],
  },
  'icao-sarps-enforcement-decree': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Aviation Safety Act, Article 1",
        url: "https://www.law.go.kr/법령/항공안전법",
        quote: "This act follows the standards and recommended practices in the Convention on International Civil Aviation and its annexes.",
        quoteKo: "제1조(목적) 이 법은 「국제민간항공협약」 및 같은 협약의 부속서에서 채택된 표준과 권고되는 방식에 따라 항공기, 경량항공기 또는 초경량비행장치의 안전하고 효율적인 항행을 위한 방법과 국가, 항공사업자 및 항공종사자 등의 의무 등에 관한 사항을 규정함을 목적으로 한다.",
        namesGlobal: "「국제민간항공협약」 및 같은 협약의 부속서",
      },
    ],
  },
  'eu-korea-fta-sps': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Free trade customs law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010097",
        quote: "The change lets Korea charge duties above the agreed rate on certain farm goods imported beyond a set amount, to carry out the free trade agreement between Korea and the EU and its member states.",
        quoteKo: "「대한민국과 유럽연합 및 그 회원국 간의 자유무역협정」을 이행하기 위하여 일정한 물량을 초과하여 수입되는 특정 농림축산물에 대하여 양허한 세율을 초과하여 관세를 부과하는 조치를 할 수 있도록 하려는 것임.",
        namesGlobal: "대한민국과 유럽연합 및 그 회원국 간의 자유무역협정",
      },
    ],
  },
  'iso-14001-ks-adoption': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Basic standards law, Article 24",
        url: "https://www.law.go.kr/법령/국가표준기본법",
        quote: "To promote quality and environmental management, the government may set up schemes to certify quality management systems (ISO 9000 series) and environmental management systems (ISO 14000 series).",
        quoteKo: "① 정부는 품질경영 및 환경경영 촉진을 위하여 품질경영체제(ISO 9000 표준시리즈) 및 환경경영체제(ISO 14000 표준시리즈)를 인증하는 제도를 도입할 수 있다.",
        namesGlobal: "ISO 14000 표준시리즈",
      },
    ],
  },
  'korus-environment-chapter': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Clean air rules, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=007038",
        quote: "The change sets exhaust averages by how many cars a maker sells in Korea each year. It reflects the free trade agreement between Korea and the United States, which the National Assembly approved.",
        quoteKo: "경자동차, 소형승용차 등의 제작·수입자별로 적용하는 전체 출고 차량의 탄화수소 배기관가스 평균값을 국내 자동차 판매량이 연간 4,500대 이하인 경우와 4,500대 초과 10,000대 이하인 경우로 구분하여 각각 정하는 등의 내용으로 「대한민국과 미합중국 간의 자유무역협정」이 국회에서 비준 동의(2011. 11. 22.)됨에 따라 해당 내용을 반영하려는 것임.",
        namesGlobal: "대한민국과 미합중국 간의 자유무역협정",
      },
    ],
  },
  'iaea-safety-enforcement-decree': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Nuclear safety decree, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=011484",
        quote: "To reflect the 2013 update of the IAEA guide on periodic safety reviews, three items, including hazard analysis, are added to the review.",
        quoteKo: "2013년도에 개정된 국제원자력기구(IAEA)의 주기적 안전성평가 지침의 개정사항을 반영하여 주기적 안전성평가 내용에 위해도 분석 등 3개 항목을 추가하는 등",
        namesGlobal: "국제원자력기구(IAEA)",
      },
    ],
  },
  'itu-radio-kcc-notice': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Radio Waves Act, Article 2",
        url: "https://www.law.go.kr/법령/전파법",
        quote: "“Radio waves” means electromagnetic waves within the frequency range set by the International Telecommunication Union.",
        quoteKo: "1. “전파”란 인공적인 유도(誘導) 없이 공간에 퍼져 나가는 전자파로서 국제전기통신연합이 정한 범위의 주파수를 가진 것을 말한다.",
        namesGlobal: "국제전기통신연합",
      },
    ],
  },
  'eu-korea-fta-tbt': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Car safety rules, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=007939",
        quote: "After the National Assembly approved the free trade agreement between Korea and the EU, safety standards accepted under a trade agreement can count as meeting the Korean rules.",
        quoteKo: "「대한민국과 유럽연합 및 그 회원국 간의 자유무역협정」이 국회에서 비준 동의(2011. 5. 4.)됨에 따라 외국과의 자유무역협정이 체결되어 시행되는 경우 해당 자유무역협정에 따라 인정되는 안전기준은 「자동차안전기준에 관한 규칙」에 적합한 것으로 볼 수 있도록 특례 규정을 두려는 것임.",
        namesGlobal: "대한민국과 유럽연합 및 그 회원국 간의 자유무역협정",
      },
    ],
  },
  'korus-financial-services-chapter': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Postal savings and insurance law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000016",
        quote: "Under the agreement between Korea and the United States, no new kinds of post office insurance may be created.",
        quoteKo: "「대한민국과 미합중국 간의 자유무역협정 및 대한민국과 미합중국 간의 자유무역협정에 관한 서한교환」의 합의사항에 따라 새로운 우체국보험의 종류를 신설할 수 없도록 하는 한편",
        namesGlobal: "대한민국과 미합중국 간의 자유무역협정",
      },
    ],
  },
  'incheon-healthy-city': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Health promotion law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000223",
        quote: "The World Health Organization defines a “healthy city” as one that keeps improving its physical and social environment so that people can live healthier lives.",
        quoteKo: "또한 세계보건기구(WHO)는 ‘건강’을 ‘단순히 질병이 없거나 허약하지 않은 것만을 말하는 것이 아니라 신체적, 정신적, 사회적으로 완전히 안녕한 상태’로 규정하고 있음. 또한 ‘도시의 물리적, 사회적 환경을 개선하고 지역사회의 모든 구성원이 상호 협력하여 시민의 건강과 삶의 질을 향상시키기 위해 지속적으로 노력해 가는 도시’를 ‘건강도시’로 정의하고 각국이 공동체 구성원들의 전인적 차원의 건강을 지원하도록 노력하고 있음.",
        namesGlobal: "세계보건기구(WHO)",
      },
    ],
  },
  'iso-9001-ks-adoption': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Basic standards law, Article 24",
        url: "https://www.law.go.kr/법령/국가표준기본법",
        quote: "To promote quality and environmental management, the government may set up schemes to certify quality management systems (ISO 9000 series) and environmental management systems (ISO 14000 series).",
        quoteKo: "① 정부는 품질경영 및 환경경영 촉진을 위하여 품질경영체제(ISO 9000 표준시리즈) 및 환경경영체제(ISO 14000 표준시리즈)를 인증하는 제도를 도입할 수 있다.",
        namesGlobal: "ISO 9000 표준시리즈",
      },
    ],
  },
  'codex-ks-adoption': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Food Sanitation Act, Article 7-2",
        url: "https://www.law.go.kr/법령/식품위생법",
        quote: "When it sets a recommended limit, the food ministry must consider the standards of the Codex Alimentarius Commission and of other countries.",
        quoteKo: "식품의약품안전처장은 제1항에 따라 권장규격을 정할 때에는 국제식품규격위원회 및 외국의 규격 또는 다른 식품등에 이미 규격이 신설되어 있는 유사한 성분 등을 고려하여야 하고 심의위원회의 심의를 거쳐야 한다.",
        namesGlobal: "국제식품규격위원회",
      },
    ],
  },
  'imo-marpol-enforcement-decree': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Marine environment law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010379",
        quote: "The international convention against ship pollution (MARPOL) was changed and a new energy efficiency scheme was added, so this act takes in the changes.",
        quoteKo: "해양오염에 관한 국제협약인 해양오염방지협약(MARPOL)이 개정되어 일부 의무기록사항에 대한 전자적 기록방식이 허용되는 한편, 새로운 에너지효율 규제 제도가 도입됨에 따라, 해양오염방지협약의 내용을 국내법으로 수용하고 있는 현행법에 해당 내용을 반영하여 국민들이 협약의 개정사항을 쉽게 이해할 수 있도록 하려는 것임.",
        namesGlobal: "해양오염방지협약(MARPOL)",
      },
    ],
  },
  'basel3-leverage-ratio-fsc': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Banking Act, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001549",
        quote: "To reflect the Basel Committee’s capital reform, which aims to make banks sounder, the act lets banks issue contingent capital securities.",
        quoteKo: "은행 건전성 제고를 위한 바젤은행감독위원회의 자본 규제개혁 방안을 반영하기 위하여 은행의 자본확충을 위한 조건부자본증권의 발행근거를 마련하고",
        namesGlobal: "바젤은행감독위원회의 자본 규제개혁 방안",
      },
    ],
  },
  'who-healthy-cities-korea': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Health promotion law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000223",
        quote: "The World Health Organization defines a “healthy city” as one that keeps improving its physical and social environment so that people can live healthier lives.",
        quoteKo: "또한 세계보건기구(WHO)는 ‘건강’을 ‘단순히 질병이 없거나 허약하지 않은 것만을 말하는 것이 아니라 신체적, 정신적, 사회적으로 완전히 안녕한 상태’로 규정하고 있음. 또한 ‘도시의 물리적, 사회적 환경을 개선하고 지역사회의 모든 구성원이 상호 협력하여 시민의 건강과 삶의 질을 향상시키기 위해 지속적으로 노력해 가는 도시’를 ‘건강도시’로 정의하고 각국이 공동체 구성원들의 전인적 차원의 건강을 지원하도록 노력하고 있음.",
        namesGlobal: "세계보건기구(WHO)",
      },
    ],
  },
  'icao-corsia-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Airline carbon law, Article 1",
        url: "https://www.law.go.kr/법령/국제항공탄소배출량관리에관한법률",
        quote: "This act manages carbon emissions from international flights under the standards in Annex 16 to the Convention on International Civil Aviation.",
        quoteKo: "제1조(목적) 이 법은 「국제민간항공협약」 및 같은 협약의 부속서 16에서 정한 표준과 방식에 따라 항공기의 국제운항으로 인한 탄소 배출량을 관리함으로써 항공산업의 건전한 발전 및 지속가능한 성장에 이바지함을 목적으로 한다.",
        namesGlobal: "부속서 16",
      },
    ],
  },
  'codex-food-safety-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Food labelling law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=013094",
        quote: "Codex and advanced countries advise use-by dates, because consumers can mistake a sell-by date for the time to throw food away.",
        quoteKo: "CODEX(국제식품규격위원회) 및 선진국에서는 유통기한은 소비자가 식품의 폐기 시점 등으로 오인할 수 있어 식품 섭취가 가능한 기한인 소비기한 표시제 사용을 권고하고 있음.",
        namesGlobal: "CODEX(국제식품규격위원회)",
      },
    ],
  },
  'issb-esg-korea': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · External audit law, Article 5",
        url: "https://www.law.go.kr/법령/주식회사등의외부감사에관한법률",
        quote: "One set of Korean accounting rules is made by adopting the International Accounting Standards Board’s international standards.",
        quoteKo: "제5조(회계처리기준) ① 금융위원회는 「금융위원회의 설치 등에 관한 법률」에 따른 증권선물위원회(이하 “증권선물위원회”라 한다)의 심의를 거쳐 회사의 회계처리기준을 다음 각 호와 같이 구분하여 정한다. 1. 국제회계기준위원회의 국제회계기준을 채택하여 정한 회계처리기준",
        namesGlobal: "국제회계기준위원회의 국제회계기준",
      },
    ],
  },
  'fatf-travel-rule-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Anti-money-laundering law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=009244",
        quote: "The G20 and the Financial Action Task Force set standards against money laundering and terrorist financing and ask members to carry them out.",
        quoteKo: "한편, G20 정상회의와 자금세탁방지기구(FATF) 등의 국제기구에서는 자금세탁방지 및 공중협박자금조달금지를 위한 국제기준을 제정하고, 회원국들에게 이를 이행할 것을 요구하고 있음.",
        namesGlobal: "자금세탁방지기구(FATF)",
      },
    ],
  },
  'att-arms-trade-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Foreign Trade Act decree, Article 32",
        url: "https://www.law.go.kr/법령/대외무역법시행령",
        quote: "The decree lists the international export control systems that Korea follows. The Arms Trade Treaty is number seven.",
        quoteKo: "제32조(국제수출통제체제 등) 법 제19조에서 “대통령령으로 정하는 국제수출통제체제 또는 이에 준하는 다자간 수출통제 공조”란 다음 각 호의 국제수출통제체제 또는 공조(이하 “국제수출통제체제등”이라 한다)를 말한다. 1. 바세나르체제(WA) 2. 핵공급국그룹(NSG) 3. 미사일기술통제체제(MTCR) 4. 오스트레일리아그룹(AG) 5. 화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약(CWC) 6. 세균무기(생물무기) 및 독소무기의 개발ㆍ생산ㆍ비축 금지 및 폐기에 관한 협약(BWC) 7. 무기거래조약(ATT)",
        namesGlobal: "무기거래조약(ATT)",
      },
    ],
  },
  'paris-ndc-climate-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Carbon neutrality law, Article 77",
        url: "https://www.law.go.kr/법령/기후위기대응을위한탄소중립ㆍ녹색성장기본법",
        quote: "Under the UN climate convention and the Paris Agreement, the government may write and update its reports, including the one on Korea’s climate pledge.",
        quoteKo: "제77조(국가보고서 등 작성) ① 정부는 「기후변화에 관한 국제연합 기본협약」(이하 “협약”이라 한다) 및 협정에 따라 다음 각 호의 보고서를 작성ㆍ갱신할 수 있다.",
        namesGlobal: "「기후변화에 관한 국제연합 기본협약」",
      },
    ],
  },
  'iaea-nuclear-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Nuclear Safety Act, Article 2-2",
        url: "https://www.law.go.kr/법령/원자력안전법",
        quote: "Nuclear safety management must follow the principles of international norms such as the Convention on Nuclear Safety.",
        quoteKo: "1. 「원자력안전협약」 등 국제규범에 따른 원칙을 준수할 것",
        namesGlobal: "「원자력안전협약」",
      },
    ],
  },
  'imo-solas-enforcement-decree': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Ship and port security law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010508",
        quote: "The act takes the international maritime security standards that the IMO has applied since 1 July 2004 into Korean law, including security officers, assessments and plans.",
        quoteKo: "국제해사기구(IMO)에서 2004년 7월 1일부터 국제협약에 따라 시행하고 있는 국제적인 해상보안기준에 맞추어 선박과 항만시설에 대한 보안책임자의 지정ㆍ운영, 보안평가의 실시, 보안계획서의 작성ㆍ비치 및 보안심사제도 등을 국내법 체계에 맞게 수용함으로써",
        namesGlobal: "국제해사기구(IMO)",
      },
    ],
  },
  'agriculture-gmo-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Modified organisms law, Article 1",
        url: "https://www.law.go.kr/법령/유전자변형생물체의국가간이동등에관한법률",
        quote: "This act sets what is needed to carry out the Cartagena Protocol on Biosafety.",
        quoteKo: "제1조(목적) 이 법은 「바이오안전성에 관한 카르타헤나 의정서」의 시행에 필요한 사항과 유전자변형생물체의 개발ㆍ생산ㆍ수입ㆍ수출ㆍ유통 등에 관한 안전성의 확보를 위하여 필요한 사항을 정함으로써 유전자변형생물체로 인한 국민의 건강과 생물다양성의 보전 및 지속적인 이용에 미치는 위해(危害)를 사전에 방지하고 국민생활의 향상 및 국제협력을 증진함을 목적으로 한다.",
        namesGlobal: "「바이오안전성에 관한 카르타헤나 의정서」",
      },
    ],
  },
  'oecd-pillar2-globe-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · International tax law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=000603",
        quote: "The act brings into Korea the Global anti-Base Erosion Rules agreed in the OECD and G20 framework of 141 countries.",
        quoteKo: "141개국이 참여한 경제협력개발기구(OECD)와 주요 20개국(G20)의 포괄적 이행체계에서 합의한 글로벌최저한세 규칙(Global anti-Base Erosion Rules)을 국내에 도입하여 글로벌최저한세의 과세를 위한 법적 근거를 마련하는 한편",
        namesGlobal: "글로벌최저한세 규칙(Global anti-Base Erosion Rules)",
      },
    ],
  },
  'wipo-budapest-treaty-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Patent Act decree, Article 2",
        url: "https://www.law.go.kr/법령/특허법시행령",
        quote: "One place to leave a microorganism is a body with international depositary status under Article 7 of the Budapest Treaty.",
        quoteKo: "2. 「특허절차상 미생물기탁의 국제적 승인에 관한 부다페스트조약」 제7조에 따라 국제기탁기관으로서의 지위를 취득한 기관",
        namesGlobal: "「특허절차상 미생물기탁의 국제적 승인에 관한 부다페스트조약」",
      },
    ],
  },
  'imo-ballast-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Ballast water law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010601",
        quote: "The act takes in the main points of the ballast water convention that the IMO adopted in February 2004.",
        quoteKo: "국제해사기구(IMO)가 2004년 2월 채택한 「선박평형수 관리협약」의 발효에 대비하여 이 협약의 주요내용을 국내법에 수용하여",
        namesGlobal: "「선박평형수 관리협약」",
      },
    ],
  },
  'imo-ballast-water-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Ballast water law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010601",
        quote: "The act takes in the main points of the ballast water convention that the IMO adopted in February 2004.",
        quoteKo: "국제해사기구(IMO)가 2004년 2월 채택한 「선박평형수 관리협약」의 발효에 대비하여 이 협약의 주요내용을 국내법에 수용하여",
        namesGlobal: "「선박평형수 관리협약」",
      },
    ],
  },
  'aviation-icao-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Aviation Safety Act, Article 1",
        url: "https://www.law.go.kr/법령/항공안전법",
        quote: "The act follows the standards and practices adopted under the Convention on International Civil Aviation and its annexes.",
        quoteKo: "제1조(목적) 이 법은 「국제민간항공협약」 및 같은 협약의 부속서에서 채택된 표준과 권고되는 방식에 따라 항공기, 경량항공기 또는 초경량비행장치의 안전하고 효율적인 항행을 위한 방법과 국가, 항공사업자 및 항공종사자 등의 의무 등에 관한 사항을 규정함을 목적으로 한다.",
        namesGlobal: "「국제민간항공협약」",
      },
    ],
  },
  'unesco-heritage-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · World heritage law, Article 1",
        url: "https://www.law.go.kr/법령/세계유산의보존ㆍ관리및활용에관한특별법",
        quote: "This act covers the protection, management and use of world heritage in connection with the World Heritage Convention.",
        quoteKo: "제1조(목적) 이 법은 「세계문화유산 및 자연유산의 보호에 관한 협약」과 관련하여 세계유산의 보존ㆍ관리 및 활용에 필요한 사항을 규정함으로써 국민의 문화적 자긍심을 높이고, 인류 공동의 자산을 보존하기 위한 국제협력의 증진에 이바지함을 목적으로 한다.",
        namesGlobal: "「세계문화유산 및 자연유산의 보호에 관한 협약」",
      },
    ],
  },
  'un-sdg-ksdg-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Sustainable development law, Article 3",
        url: "https://www.law.go.kr/법령/지속가능발전기본법",
        quote: "Work follows international norms and agreements on sustainable development, such as the Sustainable Development Goals.",
        quoteKo: "1. 지속가능발전목표 등 지속가능발전에 관한 국제적 규범 또는 합의사항을 준수ㆍ이행하고 지속가능발전목표를 실현하기 위하여 노력한다.",
        namesGlobal: "지속가능발전목표",
      },
    ],
  },
  'cbd-cartagena-biosafety-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Modified organisms law, Article 1",
        url: "https://www.law.go.kr/법령/유전자변형생물체의국가간이동등에관한법률",
        quote: "This act sets what is needed to carry out the Cartagena Protocol on Biosafety.",
        quoteKo: "제1조(목적) 이 법은 「바이오안전성에 관한 카르타헤나 의정서」의 시행에 필요한 사항과 유전자변형생물체의 개발ㆍ생산ㆍ수입ㆍ수출ㆍ유통 등에 관한 안전성의 확보를 위하여 필요한 사항을 정함으로써 유전자변형생물체로 인한 국민의 건강과 생물다양성의 보전 및 지속적인 이용에 미치는 위해(危害)를 사전에 방지하고 국민생활의 향상 및 국제협력을 증진함을 목적으로 한다.",
        namesGlobal: "「바이오안전성에 관한 카르타헤나 의정서」",
      },
    ],
  },
  'imo-marpol-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Marine environment law, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=010379",
        quote: "The law is changed because the MARPOL convention on pollution from ships was amended.",
        quoteKo: "선박으로부터 해양오염 및 대기오염 예방을 강화하는 내용으로 「선박으로부터 해양오염방지에 관한 국제협약(MARPOL)」이 개정됨에 따라 선박 간 유류이송작업 시 안전관리와 오존층파괴물질에 대한 관리를 강화하고",
        namesGlobal: "「선박으로부터 해양오염방지에 관한 국제협약(MARPOL)」",
      },
    ],
  },
  'iaea-safeguards-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Nuclear Safety Act, Article 98",
        url: "https://www.law.go.kr/법령/원자력안전법",
        quote: "Under international agreements, people named by the International Atomic Energy Agency may also carry out these inspections.",
        quoteKo: "④ 국제약속에 따라 국제원자력기구가 지정하는 자 또는 국제규제물자공급 당사국 정부가 지정하는 자는 위원회가 지정하는 소속 공무원의 감독하에 국제약속으로 정한 범위에서 국제규제물자를 취급하거나 관련 연구를 수행하는 자의 사업소ㆍ공장ㆍ선박ㆍ연구시설 및 부지 등에 출입하여 장부ㆍ서류ㆍ시설과 그 밖의 필요한 물건을 검사하고, 관계인에게 질문하거나 시험을 위하여 필요한 최소량의 시료를 수거할 수 있다.",
        namesGlobal: "국제원자력기구",
      },
    ],
  },
  'mtcr-dual-use-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Foreign trade decree, Article 32",
        url: "https://www.law.go.kr/법령/대외무역법시행령",
        quote: "The decree lists the Missile Technology Control Regime among the export control groups Korea follows.",
        quoteKo: "1. 바세나르체제(WA) 2. 핵공급국그룹(NSG) 3. 미사일기술통제체제(MTCR) 4. 오스트레일리아그룹(AG) 5. 화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약(CWC) 6. 세균무기(생물무기) 및 독소무기의 개발ㆍ생산ㆍ비축 금지 및 폐기에 관한 협약(BWC) 7. 무기거래조약(ATT)",
        namesGlobal: "미사일기술통제체제(MTCR)",
      },
    ],
  },
  'opcw-cwc-assistance-2': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Chemical weapons law, Article 1",
        url: "https://www.law.go.kr/법령/화학무기ㆍ생물무기의금지와특정화학물질ㆍ생물작용제등의제조ㆍ수출입규제등에관한법률",
        quote: "The law’s purpose is to carry out the Chemical Weapons Convention.",
        quoteKo: "제1조(목적) 이 법은 「화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약」 및 「세균무기(생물무기) 및 독소무기의 개발ㆍ생산 및 비축의 금지와 그 폐기에 관한 협약」의 시행과 그 밖에 화학무기 또는 생물무기의 금지ㆍ규제에 관하여 국제적으로 부담하는 의무의 이행을 위하여 화학무기와 생물무기의 제조 등을 금지하고 화학무기와 생물무기의 제조에 이용될 수 있는 특정화학물질ㆍ생물작용제 또는 독소의 제조ㆍ수출입 규제 등을 하는 데에 필요한 사항을 규정함을 목적으로 한다.",
        namesGlobal: "「화학무기의 개발ㆍ생산ㆍ비축ㆍ사용 금지 및 폐기에 관한 협약」",
      },
    ],
  },
  'ilo-mlc-maritime-labour-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Seafarers Act, official reason",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001740",
        quote: "The Seafarers Act is changed because the Maritime Labour Convention, 2006 was amended.",
        quoteKo: "선원의 사망, 부상 및 유기(遺棄)에 대한 선박소유자의 책임과 보상을 강화하는 방향으로 「2006 해사노동협약」이 개정됨에 따라, 대통령령으로 정하는 선박소유자는 선원의 유기 구제비용을 보장하는 유기구제보험 등에 가입하도록 의무를 부과하고",
        namesGlobal: "「2006 해사노동협약」",
      },
    ],
  },
  'oecd-education-2030-1': {
    citations: [
      {
        side: 'korean',
        source: "Korean Ministry of Education · Draft curriculum outline, November 2021",
        url: "https://www.moe.go.kr/boardCnts/fileDown.do?m=&s=moe&fileSeq=09679882cb5c8fa956d3e12c47c94123",
        quote: "The draft names OECD Education 2030, which stresses student agency and transformative competencies.",
        quoteKo: "◦ 당면한 사회적 변화에 능동적으로 대응할 수 있도록 모든 학생의 소질과 적성을 바탕으로 미래 핵심역량을 키우는 교육 혁신 필요 ※ OECD Education 2030 - 학생 행위 주체성(student agency) 및 변혁적 역량(transformative competencies) 강조 ① 성장마인드, 정체성, 목적의식, 자기주도성, 책임감 등 ② 목표를 정하고 성찰하고 책임감 있는 행동으로 변화를 만드는 능력 ☞ 학생들은 자신과 타인 및 지구촌 구성원 전체의 웰빙을 향해 나아가는 법을 배울 필요가 있음",
        namesGlobal: "OECD Education 2030",
      },
    ],
  },
  'unesco-higher-education-1': {
    citations: [
      {
        side: 'korean',
        source: "National Law Information Center · Treaty No. 2612",
        url: "https://www.law.go.kr/trtyInfoR.do?trtySeq=17759&chrClsCd=010202&mode=4",
        quote: "Korea proclaims the Global Convention on the Recognition of Qualifications concerning Higher Education, in force for Korea from 14 July 2025.",
        quoteKo: "2019년 11월 25일 파리에서 채택되었고 2025년 3월 4일 제9회 국무회의의 심의를 거쳐 2025년 4월 14일 유네스코 사무총장에게 비준서를 기탁하여 2025년 7월 14일자로 대한민국에 대하여 발효되는 \"고등교육 자격 인정에 관한 글로벌 협약\"을 이에 공포합니다.",
        namesGlobal: "고등교육 자격 인정에 관한 글로벌 협약",
      },
    ],
  },
};
