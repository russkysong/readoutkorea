/**
 * Hand-curated Agenda Arcs for high-confidence patterns.
 * Purposes and stages are drawn only from each pattern’s existing bodies,
 * date chains, and primary source URLs — no invented institutions or years.
 */

import type { AgendaArc } from '@/lib/agenda-arc';

export const CURATED_AGENDA_ARCS: Record<string, AgendaArc> = {


  'wada-abp-1': {
    purpose:
      'Detect doping via longitudinal biological markers when the substance itself is hard to find — analytics capability first, then programme rules.',
    purposeKo:
      '물질 자체보다 생체 지표 추적으로 도핑을 탐지 — 분석 역량 후 프로그램 규칙.',
    startedWhere: 'WADA Athlete Biological Passport (2009)',
    startedWhereKo: 'WADA 선수생체여권(2009)',
    startedHow:
      'WADA launched ABP (2009); KADA adopted hematological passport for elite athletes (2010) with KIST analysis.',
    startedHowKo:
      '2009 WADA ABP → 2010 KADA 혈액학적 생체여권·KIST 분석.',
    stages: [
      {
        kind: 'capability',
        year: '2009–',
        title: 'Longitudinal biomarker monitoring capability',
        titleKo: '종단 생체지표 모니터링 역량',
        summary: 'ABP tracks biological variables over time rather than single analytes.',
        summaryKo: '단일 물질이 아닌 시계열 생체 변수 추적.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/athlete-biological-passport',
      },
      {
        kind: 'pilot',
        year: '2010–2025',
        title: 'KADA ABP programme',
        titleKo: 'KADA ABP 프로그램',
        summary: 'Domestic hematological passport for elite athletes.',
        summaryKo: '국내 정예 선수 혈액학적 생체여권 운영.',
        where: 'KADA / KIST',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },



  'stockholm-pops-management-1': {
    purpose:
      'Eliminate or restrict persistent organic pollutants that bioaccumulate and travel globally.',
    purposeKo:
      '잔류·생물농축·장거리 이동하는 잔류성유기오염물질(POPs)을 금지·제한하려는 목적.',
    startedWhere: 'Stockholm Convention on POPs (2001)',
    startedWhereKo: '스톡홀름협약(2001)',
    startedHow:
      'Convention 2001/in force 2004 → Korea POPs Management Act 2007 (amended 2024).',
    startedHowKo:
      '2001 협약·2004 발효 → 2007 잔류성오염물질 관리법.',
    stages: [
      {
        kind: 'soft_law',
        year: '2001–2004',
        title: 'Stockholm Convention on POPs',
        titleKo: '스톡홀름 POPs 협약',
        summary: 'Eliminate/restrict production, use, and trade of listed POPs.',
        summaryKo: '등재 POPs의 제조·사용·무역 제거·제한.',
        where: 'Stockholm Convention',
        sourceUrl: 'https://www.pops.int/TheConvention/Overview/tabid/3351/Default.aspx',
      },
      {
        kind: 'legislation',
        year: '2007–2024',
        title: 'Korea Persistent Organic Pollutants Management Act',
        titleKo: '잔류성오염물질 관리법',
        summary: 'Manufacture/use bans, emission facilities, monitoring, remediation.',
        summaryKo: '제조·사용 제한, 배출시설, 측정망, 오염지역 정화.',
        where: 'Ministry of Environment',
        sourceUrl:
          'https://www.law.go.kr/법령/%EC%9E%94%EB%A5%98%EC%84%B1%EC%98%A4%EC%97%BC%EB%AC%BC%EC%A7%88%20%EA%B4%80%EB%A6%AC%EB%B2%95',
      },
    ],
  },




  'who-tb-1': {
    purpose:
      'Drive TB incidence and deaths down under a global elimination strategy with domestic plans and latent-TB treatment support.',
    purposeKo:
      '글로벌 퇴치 전략 아래 국내 계획·잠복결핵 치료 지원으로 결핵 발생·사망을 줄이려는 목적.',
    startedWhere: 'WHO End TB Strategy (2014)',
    startedWhereKo: 'WHO End TB Strategy(2014)',
    startedHow:
      'End TB Strategy 2014 → Korea 3rd TB Management Plan 2023–2027 under the TB Prevention Act.',
    startedHowKo:
      '2014 End TB → 결핵예방법 근거 제3차 결핵관리종합계획(2023–2027).',
    stages: [
      {
        kind: 'soft_law',
        year: '2014',
        title: 'WHO End TB Strategy',
        titleKo: 'WHO End TB Strategy',
        summary: '95% death / 90% incidence reduction targets by 2035.',
        summaryKo: '2035까지 사망 95%·발생 90% 감축 목표.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/teams/global-tuberculosis-programme/the-end-tb-strategy',
      },
      {
        kind: 'legislation',
        year: '2023–2027',
        title: 'Korea 3rd TB Management Plan / TB Prevention Act',
        titleKo: '제3차 결핵관리종합계획·결핵예방법',
        summary: 'Incidence target <20/100k by 2027; expand latent TB screening/treatment.',
        summaryKo: '2027까지 10만 명당 20명 미만·잠복결핵 검진·치료 확대.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/법령/%EA%B2%B0%ED%95%B5%EC%98%88%EB%B0%A9%EB%B2%95',
      },
    ],
  },







  'wada-prohibited-list-1': {
    purpose:
      'Publish the annual list of banned substances and methods so athletes and doctors know the bright line before competition.',
    purposeKo:
      '매년 금지 물질·방법을 공표해 선수·의사가 경기 전 경계선을 알게 하려는 목적.',
    startedWhere: 'WADA Prohibited List (annual)',
    startedWhereKo: 'WADA 금지목록(연간)',
    startedHow: 'WADA Prohibited List annual update → KADA Korean translation and publication.',
    startedHowKo: 'WADA 금지목록 연간 갱신 → KADA 한국어 번역·공표.',
    stages: [
      {
        kind: 'soft_law',
        year: 'annual',
        title: 'WADA Prohibited List',
        titleKo: 'WADA 금지목록',
        summary: 'Global list of prohibited substances and methods.',
        summaryKo: '금지 물질·방법의 글로벌 목록.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/prohibited-list',
      },
      {
        kind: 'enforcement',
        year: 'ongoing',
        title: 'KADA Korean list publication',
        titleKo: 'KADA 한국어 목록 공표',
        summary: 'Domestic translation and athlete-facing publication.',
        summaryKo: '국내 번역·선수 대상 공표.',
        where: 'KADA',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },






  'basel-hazardous-waste-1': {
    purpose:
      'Stop uncontrolled export of hazardous waste by requiring prior informed consent and domestic implementing controls.',
    purposeKo:
      '사전통보동의와 국내 이행 통제로 유해폐기물의 통제되지 않은 수출을 막으려는 목적.',
    startedWhere: 'Basel Convention (1989; in force 1992)',
    startedWhereKo: '바젤협약(1989; 1992 발효)',
    startedHow: 'Basel Convention 1989/1992 → Korean implementing law (1992).',
    startedHowKo: '1989/1992 바젤 → 1992 한국 이행법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1989–1992',
        title: 'Basel Convention',
        titleKo: '바젤협약',
        summary: 'Control of transboundary movements of hazardous wastes.',
        summaryKo: '유해폐기물 국경 이동 통제.',
        where: 'UN / Basel',
        sourceUrl: 'https://www.basel.int/TheConvention/Overview/tabid/1271/Default.aspx',
      },
      {
        kind: 'legislation',
        year: '1992–',
        title: 'Korea hazardous-waste implementing law',
        titleKo: '한국 유해폐기물 이행법',
        summary: 'Domestic statute implementing Basel PIC controls.',
        summaryKo: '바젤 PIC를 이행하는 국내법.',
        where: 'Korea',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },








  'ramsar-wetlands-3': {
    "purpose": "The Ramsar Convention, concluded on 2 February 1971, is about the conservation and wise use of wetlands. Members work together and name important wetlands for a shared list.",
    "purposeKo": "1971년 2월 2일 체결된 람사르협약은 습지의 보전과 현명한 이용에 관한 협약이다. 당사국은 서로 협력하고 중요한 습지를 공동 목록에 올린다.",
    "koreanPurpose": "The January 2007 change to the Wetlands Conservation Act created a national wetland committee. The committee considers how to act on the decisions and recommendations of the Ramsar members’ meetings.",
    "koreanPurposeKo": "2007년 1월 습지보전법 개정은 국가습지심의위원회를 만들었다. 위원회는 람사르협약 당사국 총회의 결의문과 권고사항을 어떻게 실행할지 심의한다.",
    "reasoningEcho": "The official reasons for the Korean change name the global text: “The change creates a national wetland committee to consider how to act on resolutions and recommendations from the members’ meetings of the Ramsar Convention.”",
    "reasoningEchoKo": "한국의 제정·개정이유가 글로벌 문서를 직접 밝힌다: “물새서식처로서국제적으로중요한습지에관한협약 당사국 총회에서 결정된 결의문과 권고사항의 실행 등을 심의하기 위하여 국가습지심의위원회를 설치함”",
    "startedWhere": "Ramsar",
    "startedHow": "1971.02.02 → 2007.01.26",
    "startedHowKo": "1971.02.02 → 2007.01.26",
    "stages": [
      {
        "kind": "soft_law",
        "year": "1971",
        "title": "Ramsar Convention on Wetlands",
        "summary": "The Ramsar Convention, concluded on 2 February 1971, is about the conservation and wise use of wetlands. Members work together and name important wetlands for a shared list.",
        "where": "Ramsar",
        "side": "global",
        "sourceUrl": "https://www.ramsar.org/about/the-convention-on-wetlands-and-its-mission"
      },
      {
        "kind": "legislation",
        "year": "2007",
        "title": "National wetland committee",
        "summary": "The January 2007 change to the Wetlands Conservation Act created a national wetland committee. The committee considers how to act on the decisions and recommendations of the Ramsar members’ meetings.",
        "where": "Korea",
        "side": "korean",
        "sourceUrl": "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001989"
      }
    ]
  },



  'unclos-eez-2': {
    "purpose": "The UN Convention on the Law of the Sea of 10 December 1982 lets coastal countries claim an exclusive economic zone. The zone reaches up to 200 nautical miles and gives rights over fish, minerals and other resources.",
    "purposeKo": "1982년 12월 10일 유엔해양법협약은 연안국이 배타적 경제수역을 둘 수 있게 한다. 수역은 최대 200해리이며, 수산물과 광물 등 자원에 대한 권리를 준다.",
    "koreanPurpose": "This law of August 1996 set Korea’s exclusive economic zone at up to 200 nautical miles. The official reasons say it follows the UN sea convention, which Korea ratified that year.",
    "koreanPurposeKo": "1996년 8월 제정된 이 법은 한국의 배타적 경제수역을 200해리까지로 정했다. 제정이유는 같은 해 비준한 유엔해양법협약에 따른 것이라고 밝힌다.",
    "reasoningEcho": "The official reasons for the Korean change name the global text: “As Korea ratified the UN Convention on the Law of the Sea on 29 January 1996, the law sets the exclusive economic zone the convention allows.”",
    "reasoningEchoKo": "한국의 제정·개정이유가 글로벌 문서를 직접 밝힌다: “우리나라가 1996년 1월 29일 해양법에관한국제연합협약을 비준(1996·2·28, 발효)함에 따라 동협약에서 인정하고 있는 배타적경제수역의 범위를 설정하고”",
    "startedWhere": "UN",
    "startedHow": "1982.12.10 → 1996.08.08",
    "startedHowKo": "1982.12.10 → 1996.08.08",
    "stages": [
      {
        "kind": "soft_law",
        "year": "1982",
        "title": "UN Law of the Sea Convention",
        "summary": "The UN Convention on the Law of the Sea of 10 December 1982 lets coastal countries claim an exclusive economic zone. The zone reaches up to 200 nautical miles and gives rights over fish, minerals and other resources.",
        "where": "UN",
        "side": "global",
        "sourceUrl": "https://www.un.org/depts/los/convention_agreements/texts/unclos/part5.htm"
      },
      {
        "kind": "legislation",
        "year": "1996",
        "title": "Korea’s 200-mile sea zone",
        "summary": "This law of August 1996 set Korea’s exclusive economic zone at up to 200 nautical miles. The official reasons say it follows the UN sea convention, which Korea ratified that year.",
        "where": "Korea",
        "side": "korean",
        "sourceUrl": "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001437"
      }
    ]
  },


  'unclos-territorial-sea-2': {
    "purpose": "The UN Convention on the Law of the Sea of 10 December 1982 limits the territorial sea to 12 nautical miles. It lets coastal countries enforce customs, tax, immigration and health rules in a contiguous zone of up to 24 nautical miles.",
    "purposeKo": "1982년 12월 10일 유엔해양법협약은 영해를 12해리까지로 정한다. 연안국은 24해리까지의 접속수역에서 관세, 재정, 출입국, 위생 법규를 집행할 수 있다.",
    "koreanPurpose": "The December 1995 change to the Territorial Sea Act created a contiguous zone of up to 24 nautical miles. Korea can enforce customs, tax, immigration and health rules there. The 12-mile territorial sea was already in the 1977 law.",
    "koreanPurposeKo": "1995년 12월 영해법 개정은 24해리까지의 접속수역을 만들었다. 이 수역에서 관세, 재정, 출입국, 보건·위생 법규 위반을 단속할 수 있다. 12해리 영해는 1977년 법에 이미 있었다.",
    "reasoningEcho": "The official reasons for the Korean change name the global text: “Following the UN Convention on the Law of the Sea, the act sets a contiguous zone within 24 nautical miles of the baseline.”",
    "reasoningEchoKo": "한국의 제정·개정이유가 글로벌 문서를 직접 밝힌다: “국제연합해양법협약에 따라 령해기선으로부터 24해리이내 수역에 접속수역을 설정하여”",
    "startedWhere": "UN",
    "startedHow": "1982.12.10 → 1995.12.06",
    "startedHowKo": "1982.12.10 → 1995.12.06",
    "stages": [
      {
        "kind": "soft_law",
        "year": "1982",
        "title": "UN Law of the Sea Convention",
        "summary": "The UN Convention on the Law of the Sea of 10 December 1982 limits the territorial sea to 12 nautical miles. It lets coastal countries enforce customs, tax, immigration and health rules in a contiguous zone of up to 24 nautical miles.",
        "where": "UN",
        "side": "global",
        "sourceUrl": "https://www.un.org/depts/los/convention_agreements/texts/unclos/part2.htm"
      },
      {
        "kind": "legislation",
        "year": "1995",
        "title": "Korea’s 24-mile contiguous zone",
        "summary": "The December 1995 change to the Territorial Sea Act created a contiguous zone of up to 24 nautical miles. Korea can enforce customs, tax, immigration and health rules there. The 12-mile territorial sea was already in the 1977 law.",
        "where": "Korea",
        "side": "korean",
        "sourceUrl": "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001438"
      }
    ]
  },



















  'eu-kets-1': {
    purpose:
      'Cap and trade GHG emissions on the EU ETS model so Korea’s industrial carbon price is market-based rather than subsidy-only.',
    purposeKo:
      'EU ETS 모델로 GHG를 총량·거래해 한국 산업 탄소가격을 보조금만이 아닌 시장으로 두려는 목적.',
    startedWhere: 'EU ETS (Directive 2003/87/EC)',
    startedWhereKo: 'EU ETS(지침 2003/87/EC)',
    startedHow: 'EU ETS 2003 instrument → Korean K-ETS enactment 2012.',
    startedHowKo: '2003 EU ETS → 2012 한국 배출권거래제 제정.',
    stages: [
      {
        kind: 'legislation',
        year: '2003',
        title: 'EU Emissions Trading System',
        titleKo: 'EU 배출권거래제',
        summary: 'Cap-and-trade for greenhouse gases in the EU.',
        summaryKo: 'EU GHG 총량·거래.',
        where: 'EU',
        sourceUrl: 'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex:32003L0087',
      },
      {
        kind: 'legislation',
        year: '2012',
        title: 'Korea Emissions Trading Scheme (K-ETS)',
        titleKo: '한국 배출권거래제(K-ETS)',
        summary: 'Domestic ETS statute on the EU model.',
        summaryKo: 'EU 모델의 국내 배출권거래법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },




  'ilo-osh-severe-accident-3': {
    purpose:
      'Criminalise and expand employer duties for serious industrial accidents, building on ILO OSH Convention logic.',
    purposeKo:
      'ILO OSH 협약 논리 위에 중대산업재해에 대한 사업주 의무를 형사화·확대하려는 목적.',
    startedWhere: 'ILO OSH Convention C155 (1981)',
    startedWhereKo: 'ILO OSH협약 C155(1981)',
    startedHow:
      'ILO C155 1981 → Serious Accidents Punishment Act Jan 2021 → in force Jan 2022 → expand to <50 workers Jan 2024.',
    startedHowKo: '1981 C155 → 2021.1 중대재해처벌법 → 2022.1 시행 → 2024.1 50인 미만 확대.',
    stages: [
      {
        kind: 'soft_law',
        year: '1981',
        title: 'ILO Occupational Safety and Health Convention',
        titleKo: 'ILO 산업안전보건협약',
        summary: 'International OSH duties and prevention frame.',
        summaryKo: '국제 OSH 의무·예방 틀.',
        where: 'ILO',
        sourceUrl: 'https://www.ilo.org/topics/safety-and-health-work',
      },
      {
        kind: 'legislation',
        year: '2021–2024',
        title: 'Korea Serious Accidents Punishment Act',
        titleKo: '중대재해처벌법',
        summary: 'Enactment, enforcement, then SME coverage expansion.',
        summaryKo: '제정·시행·중소 적용 확대.',
        where: 'MOEL',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },




















  'wipo-patent-1': {
    "purpose": "The Patent Cooperation Treaty of 1970 lets inventors seek protection in many countries with one international application. It was modified on 3 October 2001.",
    "purposeKo": "1970년 특허협력조약은 국제출원 하나로 여러 나라에서 특허 보호를 신청할 수 있게 한다. 2001년 10월 3일 수정되었다.",
    "koreanPurpose": "The December 2002 change to the Patent Act set one deadline of 30 months for translating international applications. The official reasons say the Patent Cooperation Treaty had changed this deadline.",
    "koreanPurposeKo": "2002년 12월 특허법 개정은 외국어로 낸 국제특허출원의 번역문 제출 기간을 30개월로 통일했다. 개정이유는 특허협력조약이 개정되어 이 기간이 바뀐 데 맞춘 것이라고 밝힌다.",
    "reasoningEcho": "The official reasons for the Korean change name the global text: “As the Patent Cooperation Treaty was amended and changed the translation deadline for international applications, the act is adjusted to match.”",
    "reasoningEchoKo": "한국의 제정·개정이유가 글로벌 문서를 직접 밝힌다: “우리나라가 가입되어 있는 특허협력조약(PCT)이 개정되어 국제특허출원의 번역문제출기간 등이 변경됨에 따라 이에 맞게 관련조항을 정비하려는 것임”",
    "startedWhere": "WIPO",
    "startedHow": "2001.10.03 → 2002.12.11",
    "startedHowKo": "2001.10.03 → 2002.12.11",
    "stages": [
      {
        "kind": "soft_law",
        "year": "2001",
        "title": "Patent Cooperation Treaty change",
        "summary": "The Patent Cooperation Treaty of 1970 lets inventors seek protection in many countries with one international application. It was modified on 3 October 2001.",
        "where": "WIPO",
        "side": "global",
        "sourceUrl": "https://www.wipo.int/en/web/pct-system/texts/articles/a3"
      },
      {
        "kind": "legislation",
        "year": "2002",
        "title": "One deadline for patent translations",
        "summary": "The December 2002 change to the Patent Act set one deadline of 30 months for translating international applications. The official reasons say the Patent Cooperation Treaty had changed this deadline.",
        "where": "Korea",
        "side": "korean",
        "sourceUrl": "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001455"
      }
    ]
  },







  'crpd-disability-1': {
    purpose:
      'Prohibit disability discrimination and implement CRPD through a dedicated Disability Anti-Discrimination Act.',
    purposeKo:
      '장애인 차별을 금지하고 CRPD를 장애인차별금지법으로 이행하려는 목적.',
    startedWhere: 'UN CRPD (2006)',
    startedWhereKo: 'UN 장애인권리협약(2006)',
    startedHow:
      'CRPD adopted 2006 → Korea Disability Anti-Discrimination Act 2007 (in force/ratification 2008).',
    startedHowKo: '2006 CRPD → 2007 장차법(2008 시행·비준).',
    stages: [
      {
        kind: 'soft_law',
        year: '2006–2008',
        title: 'CRPD adoption + Korea ratification',
        titleKo: 'CRPD 채택·한국 비준',
        summary: 'Disability rights convention; Korea ratifies with Act.',
        summaryKo: '장애인권리협약; 법과 함께 한국 비준.',
        where: 'UN',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-persons-disabilities',
      },
      {
        kind: 'legislation',
        year: '2007–2008',
        title: 'Korea Disability Anti-Discrimination Act',
        titleKo: '장애인차별금지법',
        summary: 'Dedicated domestic anti-discrimination statute.',
        summaryKo: '국내 차별금지 전담법.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },


  'hague-child-abduction-1': {
    purpose:
      'Return wrongfully removed or retained children under the Hague Abduction Convention via a Korean implementing act.',
    purposeKo:
      '헤이그 아동탈취협약 아래 불법 이동·유치 아동을 반환하고 국내 이행법으로 실행하려는 목적.',
    startedWhere: 'Hague Child Abduction Convention (1980)',
    startedWhereKo: '헤이그 아동탈취협약(1980)',
    startedHow:
      'Convention concluded 25 Oct 1980 → Korea accession 13 Dec 2012 / implementing act.',
    startedHowKo: '1980.10.25 협약 → 2012.12.13 한국 가입·이행법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1980',
        title: 'Hague Child Abduction Convention',
        titleKo: '헤이그 아동탈취협약',
        summary: 'Prompt return of wrongfully removed/retained children.',
        summaryKo: '불법 이동·유치 아동의 신속 반환.',
        where: 'HCCH',
        sourceUrl: 'https://www.hcch.net/en/instruments/conventions/specialised-sections/child-abduction',
      },
      {
        kind: 'legislation',
        year: '2012',
        title: 'Korea implementing act / accession',
        titleKo: '한국 이행법·가입',
        summary: 'Accession and domestic implementing statute.',
        summaryKo: '가입과 국내 이행법.',
        where: 'MOJ',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },


  'oecd-pillar-two-1': {
    purpose:
      'Impose a 15% global minimum tax under OECD/G20 Pillar Two so large MNEs cannot erode the tax base via low-tax jurisdictions.',
    purposeKo:
      'OECD/G20 필라 2 아래 15% 글로벌최저한세를 부과해 대기업이 저세율지로 세원을 침식하지 못하게 하려는 목적.',
    startedWhere: 'OECD/G20 GloBE Pillar Two Model Rules (2021-12-20)',
    startedWhereKo: 'OECD/G20 GloBE 필라 2 모델규칙(2021-12-20)',
    startedHow:
      'Pillar Two Model Rules 2021-12-20 → Korean enactment 2022-12-31 (Act No. 19191).',
    startedHowKo: '2021-12-20 모델규칙 → 2022-12-31 한국 제정(법률 제19191호).',
    stages: [
      {
        kind: 'soft_law',
        year: '2021',
        title: 'OECD/G20 Pillar Two Model Rules',
        titleKo: 'OECD/G20 필라 2 모델규칙',
        summary: 'GloBE global minimum tax model rules.',
        summaryKo: 'GloBE 글로벌최저한세 모델규칙.',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/sub-issues/global-minimum-tax.html',
      },
      {
        kind: 'legislation',
        year: '2022',
        title: 'Korea international tax adjustment / GloBE',
        titleKo: '국제조세조정법 글로벌최저한세',
        summary: 'Domestic enactment of Pillar Two rules.',
        summaryKo: '필라 2 규칙의 국내 입법.',
        where: 'NTS / MOEF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'stockholm-pops-1': {
    purpose:
      'Eliminate or restrict persistent organic pollutants under Stockholm/Rotterdam and implement via Korea’s POPs control law.',
    purposeKo:
      '스톡홀름·로테르담 아래 잔류성유기오염물질을 제거·제한하고 국내 POPs 관리법으로 이행하려는 목적.',
    startedWhere: 'Stockholm (2001) / Rotterdam (1998) Conventions',
    startedWhereKo: '스톡홀름(2001)·로테르담(1998) 협약',
    startedHow: 'Rotterdam 1998 / Stockholm 2001 → Korean POPs enactment 2007.',
    startedHowKo: '1998 로테르담·2001 스톡홀름 → 2007 한국 POPs법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1998–2001',
        title: 'Rotterdam + Stockholm Conventions',
        titleKo: '로테르담·스톡홀름 협약',
        summary: 'PIC for hazardous chemicals and POPs elimination/restriction.',
        summaryKo: '유해화학물질 PIC와 POPs 제거·제한.',
        where: 'UN',
        sourceUrl: 'https://www.pops.int/',
      },
      {
        kind: 'legislation',
        year: '2007',
        title: 'Korea POPs control statute',
        titleKo: '한국 POPs 관리법',
        summary: 'Domestic implementing law for persistent organic pollutants.',
        summaryKo: '잔류성유기오염물질 국내 이행법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },


  'upov-plant-variety-1': {
    purpose:
      'Protect plant breeders’ rights under UPOV 1991 so seed and variety statutes reward innovation without blocking farmers’ lawful use.',
    purposeKo:
      'UPOV 1991 아래 육성자권을 보호해 종자·품종법이 혁신을 보상하면서 농가의 적법 이용을 막지 않게 하려는 목적.',
    startedWhere: 'UPOV Convention 1991 Act',
    startedWhereKo: 'UPOV 협약 1991년 문서',
    startedHow:
      'Seed Industry Act transposition 1995/1997 → UPOV 1991 accession 2001/2002 → Plant Variety Protection Act path 2012.',
    startedHowKo: '1995/1997 종자산업법 → 2001/2002 UPOV 1991 가입 → 2012 식물신품종보호법 경로.',
    stages: [
      {
        kind: 'soft_law',
        year: '1991–2002',
        title: 'UPOV 1991 Act + Korea accession',
        titleKo: 'UPOV 1991·한국 가입',
        summary: 'International plant variety protection standard.',
        summaryKo: '국제 식물신품종 보호 기준.',
        where: 'UPOV / WIPO',
        sourceUrl: 'https://www.upov.int/',
      },
      {
        kind: 'legislation',
        year: '1995–2012',
        title: 'Korea seed / plant variety statutes',
        titleKo: '한국 종자·식물신품종법',
        summary: 'Seed Industry Act then Plant Variety Protection Act path.',
        summaryKo: '종자산업법 후 식물신품종보호법 경로.',
        where: 'MAFRA',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },












  'fatf-aml-cft-2': {
    "purpose": "The FATF Recommendations, adopted on 16 February 2012, are a framework of measures against illicit money flows. They cover the laws, rules and steps countries need to detect and stop them.",
    "purposeKo": "2012년 2월 16일 채택된 FATF 권고사항은 불법 자금 흐름을 막기 위한 조치의 틀이다. 각국이 이를 찾아내고 막는 데 필요한 법과 규정, 조치를 다룬다.",
    "koreanPurpose": "The May 2014 change requires financial firms to check who really owns an account. The official reasons say this follows the FATF Recommendations. Firms can refuse a customer they cannot identify.",
    "koreanPurposeKo": "2014년 5월 개정은 금융회사가 고객의 실소유자를 확인하도록 했다. 개정이유는 이 조치가 FATF 권고사항에 따른 것이라고 밝힌다. 고객 확인이 안 되면 거래를 거절할 수 있다.",
    "reasoningEcho": "The official reasons for the Korean change name the global text: “Following the FATF Recommendations, the law makes the real owner part of basic customer checks, and the purpose and source of funds part of stricter checks.”",
    "reasoningEchoKo": "한국의 제정·개정이유가 글로벌 문서를 직접 밝힌다: “자금세탁방지 국제기구(FATF)의 권고사항에 따라 고객의 실소유자에 관한 사항을 기본적 고객확인사항으로 규정하고, 거래의 목적과 자금의 출처 등을 강화된 고객확인사항으로 규정함으로써”",
    "startedWhere": "FATF",
    "startedHow": "2012.02.16 → 2014.05.28",
    "startedHowKo": "2012.02.16 → 2014.05.28",
    "stages": [
      {
        "kind": "soft_law",
        "year": "2012",
        "title": "FATF Recommendations",
        "summary": "The FATF Recommendations, adopted on 16 February 2012, are a framework of measures against illicit money flows. They cover the laws, rules and steps countries need to detect and stop them.",
        "where": "FATF",
        "side": "global",
        "sourceUrl": "https://www.fatf-gafi.org/en/topics/fatf-recommendations.html"
      },
      {
        "kind": "legislation",
        "year": "2014",
        "title": "Banks must check an account’s real owner",
        "summary": "The May 2014 change requires financial firms to check who really owns an account. The official reasons say this follows the FATF Recommendations. Firms can refuse a customer they cannot identify.",
        "where": "Korea",
        "side": "korean",
        "sourceUrl": "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=009244"
      }
    ]
  },















  'opcw-cwc-export-control-2': {
    purpose:
      'Control chemical dual-use exports under CWC / Australia Group via Foreign Trade Act and strategic-goods notices.',
    purposeKo:
      'CWC·호주그룹 아래 화학 이중용도 수출을 대외무역법·전략물자고시로 통제하려는 목적.',
    startedWhere: 'CWC (1997) / Australia Group',
    startedWhereKo: 'CWC(1997)·호주그룹',
    startedHow:
      'Australia Group accession 1996 → CWC in force 1997 → Foreign Trade Act / strategic-goods notices continuously revised.',
    startedHowKo: '1996 호주그룹 → 1997 CWC 발효 → 대외무역법·전략물자고시 지속 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '1996–1997',
        title: 'Australia Group + CWC',
        titleKo: '호주그룹·CWC',
        summary: 'Chemical export-control regimes.',
        summaryKo: '화학 수출통제 체제.',
        where: 'OPCW / AG',
        sourceUrl: 'https://www.opcw.org/',
      },
      {
        kind: 'enforcement',
        year: 'ongoing',
        title: 'Korea strategic export controls',
        titleKo: '한국 전략수출통제',
        summary: 'Foreign Trade Act and strategic-goods notice updates.',
        summaryKo: '대외무역법·전략물자고시 갱신.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },






















  'wto-antidumping-2': {
    "purpose": "The WTO Anti-Dumping Agreement of 1994 sets rules for acting against dumping, when a product is exported below its normal price at home. Duties are allowed only after an investigation shows harm to local industry.",
    "purposeKo": "1994년 WTO 반덤핑협정은 수출품을 자국 정상가격보다 싸게 파는 덤핑에 대응하는 규칙을 정한다. 조사를 거쳐 국내산업의 피해가 확인되어야 관세를 매길 수 있다.",
    "koreanPurpose": "The December 1995 change to the Customs Act matched Korea’s anti-dumping duty rules to the WTO agreement. Duties could now cover producers and producing countries as well as exporters, to stop dumping by detour. Korea already had anti-dumping duties before this.",
    "koreanPurposeKo": "1995년 12월 관세법 개정은 덤핑방지관세 규정을 WTO 협약에 맞췄다. 수출자와 수출국뿐 아니라 생산자와 생산국에도 관세를 매길 수 있게 해 우회 덤핑을 막았다. 덤핑방지관세 제도는 그전에도 있었다.",
    "reasoningEcho": "The official reasons for the Korean change name the global text: “The change brings the related Korean rules into line with the WTO Anti-Dumping Agreement.”",
    "reasoningEchoKo": "한국의 제정·개정이유가 글로벌 문서를 직접 밝힌다: “국내 관련법규를 세계무역기구의 덤핑방지관세협약과 일치시킴”",
    "startedWhere": "WTO",
    "startedHow": "1994.04.15 → 1995.12.06",
    "startedHowKo": "1994.04.15 → 1995.12.06",
    "stages": [
      {
        "kind": "soft_law",
        "year": "1994",
        "title": "WTO Anti-Dumping Agreement",
        "summary": "The WTO Anti-Dumping Agreement of 1994 sets rules for acting against dumping, when a product is exported below its normal price at home. Duties are allowed only after an investigation shows harm to local industry.",
        "where": "WTO",
        "side": "global",
        "sourceUrl": "https://www.wto.org/english/tratop_e/adp_e/adp_e.htm"
      },
      {
        "kind": "legislation",
        "year": "1995",
        "title": "Korea’s anti-dumping duty rules",
        "summary": "The December 1995 change to the Customs Act matched Korea’s anti-dumping duty rules to the WTO agreement. Duties could now cover producers and producing countries as well as exporters, to stop dumping by detour. Korea already had anti-dumping duties before this.",
        "where": "Korea",
        "side": "korean",
        "sourceUrl": "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010102&lsId=001556"
      }
    ]
  },

  'wto-gpa-2': {
    purpose:
      'Open government procurement under the WTO GPA and run it through KONEPS under continuous National Contracts Act updates.',
    purposeKo:
      'WTO GPA 아래 정부조달을 개방하고 국가계약법 지속 개정과 나라장터(KONEPS)로 운영하려는 목적.',
    startedWhere: 'WTO Government Procurement Agreement',
    startedWhereKo: 'WTO 정부조달협정(GPA)',
    startedHow: 'Korea GPA accession 1994 → KONEPS launch 2002 → National Contracts Act continuously revised.',
    startedHowKo: '1994 GPA 가입 → 2002 나라장터 → 국가계약법 지속 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '1994',
        title: 'WTO GPA + Korea accession',
        titleKo: 'WTO GPA·한국 가입',
        summary: 'Plurilateral rules opening covered government procurement.',
        summaryKo: '적용 대상 정부조달을 개방하는 복수국간 규칙.',
        where: 'WTO',
        sourceUrl: 'https://www.wto.org/english/tratop_e/gproc_e/gp_gpa_e.htm',
      },
      {
        kind: 'capability',
        year: '2002–',
        title: 'KONEPS + National Contracts Act',
        titleKo: '나라장터·국가계약법',
        summary: 'Electronic procurement portal and domestic contracts statute.',
        summaryKo: '전자조달 포털과 국내 계약법.',
        where: 'PPS',
        sourceUrl: 'https://www.pps.go.kr/',
      },
    ],
  },





  'mifid-fcpa-1': {
    purpose:
      'Protect financial consumers under MiFID II / IOSCO-style conduct rules via Korea’s Financial Consumer Protection Act.',
    purposeKo:
      'MiFID II·IOSCO식 행위규칙 아래 금융소비자를 보호하고 금융소비자보호법으로 이행하려는 목적.',
    startedWhere: 'EU MiFID II (2014) / IOSCO conduct principles',
    startedWhereKo: 'EU MiFID II(2014)·IOSCO 행위원칙',
    startedHow: 'EU MiFID II adoption 2014 → Korean FCPA enactment 2021.',
    startedHowKo: '2014 EU MiFID II → 2021 한국 금융소비자보호법.',
    stages: [
      {
        kind: 'legislation',
        year: '2014',
        title: 'EU MiFID II',
        titleKo: 'EU MiFID II',
        summary: 'EU markets-in-financial-instruments conduct and investor protection.',
        summaryKo: 'EU 금융상품시장 행위·투자자 보호.',
        where: 'EU',
        sourceUrl: 'https://finance.ec.europa.eu/regulation-and-supervision/financial-services-legislation_en',
      },
      {
        kind: 'legislation',
        year: '2021',
        title: 'Korea Financial Consumer Protection Act',
        titleKo: '금융소비자보호법',
        summary: 'Dedicated domestic financial-consumer statute.',
        summaryKo: '국내 금융소비자 전담법.',
        where: 'FSC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },



  'oecd-crs-aeoi-1': {
    purpose: "The OECD Council approved the Common Reporting Standard on 15 July 2014, after a request from the G20. It asks countries to collect account data from their financial institutions and exchange it automatically with other countries every year.",
    purposeKo: "OECD 이사회는 G20의 요청에 따라 마련한 공통보고기준을 2014년 7월 15일 승인했다. 각국이 금융회사에서 계좌 정보를 받아 해마다 다른 나라와 자동으로 교환하도록 요청한다.",
    koreanPurpose: "Article 36(6) of the tax act lets Korea ask financial firms for the data it needs to exchange financial information regularly with treaty partners. The rule was added on 1 January 2013.",
    koreanPurposeKo: "「국제조세조정에 관한 법률」 제36조제6항은 조세조약에 따라 상대국과 금융정보를 정기적으로 교환하는 데 필요한 자료를 금융회사에 요구할 수 있게 한다. 이 규정은 2013년 1월 1일 옛 제31조제3항으로 신설되었다. OECD 이사회가 공통보고기준을 승인한 2014년보다 앞선다.",
    reasoningEcho: "Both cover regular exchange of financial account data between tax authorities. The Korean rule came a year before the OECD standard.",
    reasoningEchoKo: "둘 다 세무 당국 사이의 정기적인 금융정보 교환을 다룬다. 한국 규정이 OECD 기준보다 1년 먼저 나왔다.",
    startedWhere: "OECD",
    startedWhereKo: "OECD",
    startedHow: "The OECD Council approved the standard on 15 July 2014.",
    startedHowKo: "OECD 이사회가 2014년 7월 15일 기준을 승인했다.",
    stages: [
      {
        kind: "legislation",
        year: "2013",
        title: "Regular exchange added to the tax act",
        titleKo: "정기 금융정보 교환 규정 신설",
        summary: "Korea could ask financial firms for data to exchange with treaty partners.",
        summaryKo: "조세조약 상대국과 교환할 자료를 금융회사에 요구할 수 있게 했다.",
        where: "Korea",
        sourceUrl: "https://www.law.go.kr/법령/국제조세조정에관한법률",
        side: "korean"
      },
      {
        kind: "soft_law",
        year: "2014",
        title: "OECD Common Reporting Standard",
        titleKo: "OECD 공통보고기준",
        summary: "Calls for yearly exchange of financial account data between countries.",
        summaryKo: "나라 사이에 금융계좌 정보를 해마다 교환하도록 한다.",
        where: "OECD",
        sourceUrl: "https://www.oecd.org/en/topics/sub-issues/automatic-exchange-of-information.html",
        side: "global"
      }
    ]
  },



  'uncac-anti-corruption-1': {
    purpose:
      'Prevent public-sector conflicts of interest under UNCAC via Korea’s Conflict of Interest Prevention Act for public officials.',
    purposeKo:
      'UNCAC 아래 공직 이해충돌을 예방하고 공직자이해충돌방지법으로 이행하려는 목적.',
    startedWhere: 'UN Convention against Corruption (2003)',
    startedWhereKo: '유엔부패방지협약(2003)',
    startedHow: 'UNCAC 2003 → Korea ratification 2008 → Conflict of Interest Prevention Act 2021.',
    startedHowKo: '2003 UNCAC → 2008 비준 → 2021 공직자이해충돌방지법.',
    stages: [
      {
        kind: 'soft_law',
        year: '2003–2008',
        title: 'UNCAC + Korea ratification',
        titleKo: 'UNCAC·한국 비준',
        summary: 'Global anti-corruption convention; Korea ratifies 2008.',
        summaryKo: '글로벌 반부패 협약; 2008 한국 비준.',
        where: 'UN',
        sourceUrl: 'https://www.unodc.org/unodc/en/corruption/uncac.html',
      },
      {
        kind: 'legislation',
        year: '2021',
        title: 'Korea Conflict of Interest Prevention Act',
        titleKo: '공직자이해충돌방지법',
        summary: 'Dedicated domestic conflict-of-interest statute.',
        summaryKo: '국내 이해충돌 전담법.',
        where: 'ACRC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },


  'wto-gpa-1': {
    purpose:
      'Bind government procurement openness under GPA (1994/2012 revised) through the National Contracts Act and KONEPS.',
    purposeKo:
      'GPA(1994·2012 개정) 아래 정부조달 개방을 국가계약법과 나라장터로 구속하려는 목적.',
    startedWhere: 'WTO GPA 1994 / revised GPA 2012',
    startedWhereKo: 'WTO GPA 1994·2012 개정 GPA',
    startedHow:
      'GPA 1994 → National Contracts Act 1995 → GPA EIF 1997 → KONEPS 2002 → revised GPA EIF 2016.',
    startedHowKo: '1994 GPA → 1995 국가계약법 → 1997 GPA 발효 → 2002 나라장터 → 2016 개정 GPA 발효.',
    stages: [
      {
        kind: 'soft_law',
        year: '1994–2016',
        title: 'WTO GPA (original + revised)',
        titleKo: 'WTO GPA(원·개정)',
        summary: 'Plurilateral government-procurement market access rules.',
        summaryKo: '정부조달 시장접근 복수국간 규칙.',
        where: 'WTO',
        sourceUrl: 'https://www.wto.org/english/tratop_e/gproc_e/gp_gpa_e.htm',
      },
      {
        kind: 'legislation',
        year: '1995–2002',
        title: 'Korea National Contracts Act + KONEPS',
        titleKo: '국가계약법·나라장터',
        summary: 'Domestic contracts statute and electronic procurement system.',
        summaryKo: '국내 계약법과 전자조달 시스템.',
        where: 'PPS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },






};
