export const growthTabs=[['search','Search Intelligence','검색 인텔리전스'],['competitors','Competitor Intelligence','경쟁사 분석'],['demand','Market Demand','시장 수요'],['channels','Integration Partners','연동 파트너'],['opportunities','Automation Opportunities','자동화 기회']] as const;
export type GrowthTab=typeof growthTabs[number][0];
