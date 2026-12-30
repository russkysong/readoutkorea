/**
 * English names for Korean ministries and agencies.
 * `en` says what the Korean name says; `common` is the name used in English, when it differs.
 */
const NAMES: Record<string, { en: string; common?: string }> = {
  '개인정보보호위원회': { en: 'Personal Information Protection Commission' },
  '고용노동부': { en: 'Ministry of Employment and Labor' },
  '공정거래위원회': { en: 'Fair Trade Commission' },
  '과학기술정보통신부': { en: 'Ministry of Science, Technology, Information and Communication', common: 'Ministry of Science and ICT' },
  '관세청': { en: 'Customs Agency', common: 'Korea Customs Service' },
  '교육부': { en: 'Ministry of Education' },
  '국가기술표준원': { en: 'National Institute of Technology Standards', common: 'Korean Agency for Technology and Standards' },
  '국가데이터처': { en: 'National Data Office', common: 'Ministry of Data and Statistics' },
  '국가유산청': { en: 'National Heritage Agency', common: 'Korea Heritage Service' },
  '국가인권위원회': { en: 'National Human Rights Commission' },
  '국가정보원': { en: 'National Intelligence Service' },
  '국립생물자원관': { en: 'National Institute of Biological Resources' },
  '국무조정실': { en: 'Office for State Affairs Coordination', common: 'Office for Government Policy Coordination' },
  '국민권익위원회': { en: 'Commission on People’s Rights and Interests', common: 'Anti-Corruption and Civil Rights Commission' },
  '국방부': { en: 'Ministry of National Defense' },
  '국세청': { en: 'National Tax Agency', common: 'National Tax Service' },
  '국토교통부': { en: 'Ministry of National Land and Transport', common: 'Ministry of Land, Infrastructure and Transport' },
  '국회': { en: 'National Assembly' },
  '금융감독원': { en: 'Financial Supervisory Service' },
  '금융위원회': { en: 'Financial Commission', common: 'Financial Services Commission' },
  '금융정보분석원': { en: 'Financial Information Analysis Institute', common: 'Korea Financial Intelligence Unit' },
  '기획예산처': { en: 'Office of Planning and Budget', common: 'Ministry of Planning and Budget' },
  '기획재정부': { en: 'Ministry of Planning and Finance', common: 'Ministry of Economy and Finance' },
  '기후에너지환경부': { en: 'Ministry of Climate, Energy and Environment' },
  '농림축산식품부': { en: 'Ministry of Agriculture, Forestry, Livestock and Food', common: 'Ministry of Agriculture, Food and Rural Affairs' },
  '문화체육관광부': { en: 'Ministry of Culture, Sports and Tourism' },
  '미생물 기탁기관': { en: 'Microorganism depositaries' },
  '방송미디어통신위원회': { en: 'Broadcasting, Media and Communications Commission', common: 'Korea Media and Communications Commission' },
  '방송통신위원회': { en: 'Broadcasting and Communications Commission', common: 'Korea Communications Commission' },
  '방위사업청': { en: 'Defense Projects Agency', common: 'Defense Acquisition Program Administration' },
  '법무부': { en: 'Ministry of Legal Affairs', common: 'Ministry of Justice' },
  '법제처': { en: 'Office of Legislation', common: 'Ministry of Government Legislation' },
  '보건복지부': { en: 'Ministry of Health and Welfare' },
  '산업통상부': { en: 'Ministry of Industry and Trade', common: 'Ministry of Trade, Industry and Resources' },
  '산업통상부 무역위원회': { en: 'Trade Commission of the Ministry of Industry and Trade', common: 'Korea Trade Commission' },
  '산업통상자원부': { en: 'Ministry of Industry, Trade and Resources', common: 'Ministry of Trade, Industry and Energy' },
  '성평등가족부': { en: 'Ministry of Gender Equality and Family' },
  '식품의약품안전처': { en: 'Office of Food and Drug Safety', common: 'Ministry of Food and Drug Safety' },
  '여성가족부': { en: 'Ministry of Women and Family', common: 'Ministry of Gender Equality and Family' },
  '외교부': { en: 'Ministry of Diplomacy', common: 'Ministry of Foreign Affairs' },
  '우주항공청': { en: 'Space and Aviation Agency', common: 'Korea AeroSpace Administration' },
  '원자력안전위원회': { en: 'Nuclear Safety Commission', common: 'Nuclear Safety and Security Commission' },
  '재정경제부': { en: 'Ministry of Finance and Economy' },
  '조달청': { en: 'Procurement Agency', common: 'Public Procurement Service' },
  '지방자치단체': { en: 'Local governments' },
  '지식재산처': { en: 'Office of Intellectual Property', common: 'Ministry of Intellectual Property' },
  '질병관리청': { en: 'Disease Control Agency', common: 'Korea Disease Control and Prevention Agency' },
  '특허청': { en: 'Patent Agency', common: 'Korean Intellectual Property Office' },
  '한국 NCP': { en: 'Korean National Contact Point' },
  '한국거래소': { en: 'Korea Exchange' },
  '한국교통연구원': { en: 'Korea Transport Research Institute', common: 'Korea Transport Institute' },
  '한국도핑방지위원회': { en: 'Korea Anti-Doping Commission', common: 'Korea Anti-Doping Agency' },
  '한국소비자원': { en: 'Korea Consumer Institute', common: 'Korea Consumer Agency' },
  '한국은행': { en: 'Bank of Korea' },
  '한국전력': { en: 'Korea Electric Power', common: 'Korea Electric Power Corporation' },
  '한국항공우주청': { en: 'Korea Aviation and Space Agency', common: 'Korea AeroSpace Administration' },
  '한국인터넷진흥원': { en: 'Korea Internet Promotion Agency', common: 'Korea Internet & Security Agency' },
  '해양수산부': { en: 'Ministry of Oceans and Fisheries' },
  '해양환경관리공단': { en: 'Marine Environment Management Corporation', common: 'Korea Marine Environment Management Corp.' },
  '행정안전부': { en: 'Ministry of Administration and Safety', common: 'Ministry of the Interior and Safety' },
  '헌법재판소': { en: 'Constitutional Court' },
  '환경부': { en: 'Ministry of Environment' },
  '4차산업혁명위원회': { en: 'Fourth Industrial Revolution Commission', common: 'Presidential Committee on the Fourth Industrial Revolution' },
};

const stripParen = (raw: string) => raw.replace(/\s*\([^)]*\)/g, '').trim();

/** The name of one agency, or null when the list lacks it. */
export function ministryName(ko: string): { en: string; common?: string } | null {
  return NAMES[stripParen(ko)] ?? null;
}

/** "Ministry of Legal Affairs (Ministry of Justice)". Joint entries keep every agency; an unlisted one stays as recorded. */
export function agencyLabel(raw: string): string {
  return raw.split(/\s*\/\s*/).map((part) => {
    const name = ministryName(part);
    if (!name) return part;
    return name.common ? `${name.en} (${name.common})` : name.en;
  }).join(' / ');
}
