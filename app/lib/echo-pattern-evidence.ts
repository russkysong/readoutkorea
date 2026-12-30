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
};
