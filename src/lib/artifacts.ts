import type { BranchFilter } from '../types'
import { archiveArtifacts } from './archive'
import { matchesBranch, people, type FamilyBranch } from './genealogy'

export interface ArtifactFact {
  label: string
  value: string
}

export interface Artifact {
  id: string
  title: string
  dateLabel: string
  year: number
  kind: string
  branch: FamilyBranch
  summary: string
  excerpt: string
  facts: ArtifactFact[]
  personIds: string[]
  sourceTitle: string
  sourceUrl: string
  relatedIds: string[]
  image?: string
  body?: string
  attribution?: string
}

const recordArtifacts: Artifact[] = [
  {
    id: 'booth-indenture',
    title: 'Indenture for the Booth',
    dateLabel: '7 July 1684',
    year: 1684,
    kind: 'Indenture',
    branch: 'paternal-stovall',
    summary:
      'Bartholomew Stovall signed with his mark, binding himself to merchant John Bright for four years’ passage to Virginia.',
    excerpt:
      'Born Aug 24, 1664/65 Albury, Surrey, England; signed indenture July 7, 1684 to John Bright; sailed on ship Booth to Jamestown, VA; married Anne Burton Aug 8, 1693; 1715 patent for 318 acres at Deep Creek, Henrico Co., VA; died May 1, 1721.',
    facts: [
      { label: 'Date', value: '7 July 1684' },
      { label: 'Signed', value: 'With his mark' },
      { label: 'Bound to', value: 'John Bright, merchant' },
      { label: 'Term', value: 'Four years' },
      { label: 'Ship', value: 'Booth' },
      { label: 'Landfall', value: 'Jamestown, Virginia, late 1684' },
    ],
    personIds: ['gen10-bartholomew-stovall'],
    sourceTitle: 'WikiTree — Bartholomew (Stoffold) Stovall Sr. (Stoffold-8)',
    sourceUrl: 'https://www.wikitree.com/wiki/Stoffold-8',
    relatedIds: ['deep-creek-patent', 'st-johns-marriage'],
  },
  {
    id: 'st-johns-marriage',
    title: 'Marriage at St. John’s',
    dateLabel: '8 August 1693',
    year: 1693,
    kind: 'Parish & court record',
    branch: 'paternal-stovall',
    summary:
      'Henrico County marriage of Bartholomew Stovall and Anne Burton, later confirmed when the court acknowledged her portion as an orphan of Thomas Burton.',
    excerpt:
      'Cites Aug 8, 1693 Henrico County marriage license and Dec 1, 1699 Henrico County Court record naming her orphan of Thomas Burton, dec’d.',
    facts: [
      { label: 'Marriage', value: '8 August 1693, Henrico County, Virginia' },
      { label: 'Church', value: 'St. John’s Church, as named in Bartholomew’s record' },
      { label: 'Court', value: '1 December 1699, Henrico County' },
      { label: 'Anne’s father', value: 'Thomas Burton, deceased by 1699 — named, no separate profile' },
    ],
    personIds: ['gen10-bartholomew-stovall', 'gen10-anne-burton'],
    sourceTitle: 'WikiTree — Bartholomew (Stoffold) Stovall Sr. (Stoffold-8)',
    sourceUrl: 'https://www.wikitree.com/wiki/Stoffold-8',
    relatedIds: ['booth-indenture', 'deep-creek-patent'],
  },
  {
    id: 'deep-creek-patent',
    title: 'Deep Creek land patent',
    dateLabel: '16 August 1715',
    year: 1715,
    kind: 'Virginia land grant',
    branch: 'paternal-stovall',
    summary: '318 acres on the south side of the James River at Deep Creek, then Henrico, now Powhatan County.',
    excerpt:
      'On Aug 16, 1715, received a Virginia Land Grant for 318 acres on the south side of the James River at Deep Creek (then Henrico Co., now Powhatan Co., ~30 miles west of Richmond).',
    facts: [
      { label: 'Date', value: '16 August 1715' },
      { label: 'Acreage', value: '318 acres' },
      { label: 'Place', value: 'Deep Creek, south side of the James' },
      { label: 'County then', value: 'Henrico' },
      { label: 'County now', value: 'Powhatan' },
      { label: 'Will', value: 'Executed 14 June 1718; Bartholomew died 1 May 1721' },
    ],
    personIds: ['gen10-bartholomew-stovall'],
    sourceTitle: 'WikiTree — Stoffold-8, citing the patent',
    sourceUrl: 'https://www.wikitree.com/wiki/Stoffold-8',
    relatedIds: ['booth-indenture', 'thompson-stovall'],
  },
  {
    id: 'thompson-stovall',
    title: 'The Family of Bartholomew Stovall',
    dateLabel: '1993 / 2021',
    year: 1993,
    kind: 'Scholarly genealogy',
    branch: 'paternal-stovall',
    summary:
      'Neil D. Thompson, FASG, for the Stovall Family Association: eight generations of Stovalls in England and America.',
    excerpt:
      'Definitive scholarly genealogy documenting Bartholomew Stovall’s Albury, Surrey origins and American descendants.',
    facts: [
      { label: 'Author', value: 'Neil D. Thompson, FASG' },
      { label: 'Publisher', value: 'Stovall Family Association' },
      { label: 'Editions', value: '1993 / 2021' },
      { label: 'Scope', value: 'Albury origins through American descendants' },
    ],
    personIds: ['gen10-bartholomew-stovall', 'gen11-george-stovold', 'gen13-george-stovold-sr'],
    sourceTitle: 'Stovall Family Association — The Family of Bartholomew Stovall',
    sourceUrl: 'https://stovall.org/product/the-family-of-bartholomew-stovall-eight-generations-of-stovalls-in-england-and-america/',
    relatedIds: ['booth-indenture', 'deep-creek-patent'],
  },
  {
    id: 'dar-josiah',
    title: 'Patriot record of Pvt. Josiah Stovall',
    dateLabel: 'American Revolution',
    year: 1776,
    kind: 'DAR & NSSAR',
    branch: 'paternal-stovall',
    summary: 'Private, Granville County Regiment, North Carolina Militia. DAR Patriot #A110795. NSSAR #299119.',
    excerpt:
      'DAR Patriot Ancestor A110795; NSSAR Ancestor #299119. Born 1749 Lunenburg/Henrico Co., VA; died 20 Nov 1798 Lincoln Co., GA; son of John Stovall Sr. and Dorcas.',
    facts: [
      { label: 'DAR', value: 'Patriot Ancestor #A110795' },
      { label: 'NSSAR', value: 'Patriot Ancestor #299119' },
      { label: 'Service', value: 'Private, Granville County Regiment, North Carolina Militia' },
      { label: 'Also', value: 'Patriotic service, as stated on his profile' },
      { label: 'Death', value: '20 November 1798, Lincoln County (formerly Wilkes), Georgia' },
    ],
    personIds: ['gen8-josiah-stovall-sr', 'gen9-john-stovall-sr', 'gen9-dorcas-stovall'],
    sourceTitle: 'WikiTree — Pvt. Josiah Stovall Sr. (Stovall-52)',
    sourceUrl: 'https://www.wikitree.com/wiki/Stovall-52',
    relatedIds: ['ralph-cemetery', 'granville-will'],
  },
  {
    id: 'granville-will',
    title: 'Will of John Stovall Sr.',
    dateLabel: '29 July 1781',
    year: 1781,
    kind: 'Will',
    branch: 'paternal-stovall',
    summary: 'Dated 29 July 1781 and probated November 1781 in Granville County, North Carolina. Dorcas is named. Her maiden name is unproven.',
    excerpt:
      'Son of John Stovall Sr. (1700–1781) and Dorcas; John’s will dated 29 July 1781 in Granville County, NC.',
    facts: [
      { label: 'Will dated', value: '29 July 1781' },
      { label: 'Probated', value: 'November 1781' },
      { label: 'Record', value: 'Granville County, NC, Deed Book I, pp. 313–314' },
      { label: 'Open point', value: 'Dorcas is often called Drury in older trees; DAR, SAR, and the WikiTree study say the maiden name is unproven' },
    ],
    personIds: ['gen9-john-stovall-sr', 'gen9-dorcas-stovall', 'gen8-josiah-stovall-sr'],
    sourceTitle: 'WikiTree — Dorcas Stovall (Drury-216) and Stovall-52',
    sourceUrl: 'https://www.wikitree.com/wiki/Drury-216',
    relatedIds: ['dar-josiah'],
  },
  {
    id: 'ralph-cemetery',
    title: 'Ralph Stovall Family Cemetery',
    dateLabel: '12 December 1845',
    year: 1845,
    kind: 'Cemetery transcription',
    branch: 'paternal-stovall',
    summary: 'MSGenWeb transcription for Mary Hicks Stovall, buried near Byram, Hinds County, Mississippi.',
    excerpt: 'Stovall, Mary Hicks, wf of Josiah b. VA 20 Nov 1751 d. 12 Dec 1845.',
    facts: [
      { label: 'Stone', value: 'Mary Hicks, wife of Josiah' },
      { label: 'Born', value: '20 November 1751, Virginia' },
      { label: 'Died', value: '12 December 1845, age 94' },
      { label: 'Cemetery', value: 'Ralph Stovall Family Cemetery, near Byram, Hinds County' },
    ],
    personIds: ['gen8-mary-polly-hicks', 'gen8-josiah-stovall-sr'],
    sourceTitle: 'Ralph Stovall Family Cemetery — Hinds County, MSGenWeb',
    sourceUrl: 'http://msgw.org/hinds/cem_ralph_stovall_fam.html',
    relatedIds: ['dar-josiah'],
  },
  {
    id: 'kith-and-kin',
    title: 'Southern Kith and Kin, Vol. 4',
    dateLabel: '1958',
    year: 1958,
    kind: 'Compiled genealogy',
    branch: 'paternal-stovall',
    summary: 'Jewel Davis Scarborough’s entry for Peter Simpson Stovall, son of Dr. William Tatom Stovall and Sarah Clementine Ewing.',
    excerpt:
      'Entry 1-7-5: Peter Simpson Stovall, b. Aug 28, 1863, d. 1922, son of Dr. William Tatom Stovall and Sarah Clementine Ewing; married Annie Read Askew; elected State Treasurer of Mississippi Nov 7, 1911.',
    facts: [
      { label: 'Author', value: 'Jewel Davis Scarborough' },
      { label: 'Entry', value: '1-7-5, Peter Simpson Stovall' },
      { label: 'Born', value: '28 August 1863' },
      { label: 'Died', value: '1922' },
      { label: 'Election', value: 'State treasurer, 7 November 1911' },
    ],
    personIds: ['gen5-peter-simpson-stovall', 'gen6-william-tatum-stovall', 'gen6-sara-clementine-ewing', 'gen5-anna-read-askew'],
    sourceTitle: 'Internet Archive — Southern Kith and Kin, Vol. 4',
    sourceUrl: 'https://archive.org/stream/southernkithkinr04scar/southernkithkinr04scar_djvu.txt',
    relatedIds: ['state-treasurer', 'mdah-postcard'],
  },
  {
    id: 'state-treasurer',
    title: '31st State Treasurer of Mississippi',
    dateLabel: '15 Jan 1912 – 17 Jan 1916',
    year: 1912,
    kind: 'Public office',
    branch: 'paternal-stovall',
    summary: 'Peter Simpson Stovall, Democrat, in the official list of Mississippi state treasurers. He ran in the 1915 primary and finished fifth.',
    excerpt: 'Peter Simpson Stovall, 31st State Treasurer of Mississippi, Democratic, January 15, 1912 – January 17, 1916.',
    facts: [
      { label: 'Office', value: '31st State Treasurer of Mississippi' },
      { label: 'Party', value: 'Democratic' },
      { label: 'Term', value: '15 January 1912 – 17 January 1916' },
      { label: '1915 primary', value: 'Finished 5th, 6,706 votes' },
    ],
    personIds: ['gen5-peter-simpson-stovall'],
    sourceTitle: 'Wikipedia — Mississippi State Treasurer',
    sourceUrl: 'https://en.wikipedia.org/wiki/Mississippi_State_Treasurer',
    relatedIds: ['kith-and-kin', 'mdah-postcard'],
  },
  {
    id: 'mdah-postcard',
    title: 'Home of P. S. Stovall, Clinton',
    dateLabel: 'Cooper Postcard Collection',
    year: 1912,
    kind: 'Archival postcard',
    branch: 'paternal-stovall',
    summary: 'A historic postcard of the Clinton, Hinds County home, preserved by the Mississippi Department of Archives and History.',
    excerpt: '“Home of P. S. Stovall, Clinton, Mississippi.” (Hinds County).',
    facts: [
      { label: 'Title', value: 'Home of P. S. Stovall, Clinton, Mississippi' },
      { label: 'Collection', value: 'MDAH Cooper Postcard Collection' },
      { label: 'County', value: 'Hinds County' },
    ],
    personIds: ['gen5-peter-simpson-stovall'],
    sourceTitle: 'Mississippi Department of Archives & History',
    sourceUrl: 'https://da.mdah.ms.gov/series/cooper/detail/19055',
    relatedIds: ['state-treasurer'],
  },
  {
    id: 'sheriff-1946',
    title: 'Sheriff and tax collector',
    dateLabel: '25 March 1946',
    year: 1946,
    kind: 'Newspaper',
    branch: 'paternal-stovall',
    summary: 'The Greenville Delta Democrat-Times names John A. Stovall as Sheriff and Tax Collector of Washington County.',
    excerpt: 'John A. Stovall listed as Sheriff and Tax Collector of Washington County, Mississippi.',
    facts: [
      { label: 'Paper', value: 'Greenville Delta Democrat-Times' },
      { label: 'Date', value: '25 March 1946, page 1' },
      { label: 'Office', value: 'Sheriff and Tax Collector, Washington County' },
      { label: 'Also', value: 'University of Mississippi, class of 1924, Sigma Alpha Epsilon, Mississippi Gamma' },
    ],
    personIds: ['gen4-john-askew-stovall-sr'],
    sourceTitle: 'Greenville Delta Democrat-Times (25 March 1946)',
    sourceUrl: 'https://newspaperarchive.com/greenville-delta-democrat-times-mar-25-1946-p-1/',
    relatedIds: ['fletcher-obituary', 'fletcher-v-nemitz'],
  },
  {
    id: 'fletcher-v-nemitz',
    title: 'Fletcher v. Nemitz',
    dateLabel: '1966',
    year: 1966,
    kind: 'Mississippi Supreme Court',
    branch: 'paternal-stovall',
    summary:
      'Willie Fletcher Stovall appears as executor of the estate of her mother, Mrs. N. E. Fletcher of Cleveland, Mississippi.',
    excerpt:
      'Revived by daughter Mrs. Willie Fletcher Stovall, Executor of the Estate of Mrs. N. E. Fletcher of Cleveland, Mississippi.',
    facts: [
      { label: 'Case', value: 'Fletcher v. Nemitz, 186 So. 2d 232 (Miss. 1966)' },
      { label: 'Role', value: 'Executor, daughter of Mrs. N. E. Fletcher' },
      { label: 'Place', value: 'Cleveland, Bolivar County, Mississippi' },
      { label: 'Open point', value: 'The father’s full name is not in the record' },
    ],
    personIds: ['gen4-willie-o-fletcher'],
    sourceTitle: 'CourtListener — Fletcher v. Nemitz',
    sourceUrl: 'https://www.courtlistener.com/opinion/7495705/fletcher-v-nemitz/',
    relatedIds: ['fletcher-obituary'],
  },
  {
    id: 'fletcher-obituary',
    title: 'Obituary of Willie Fletcher Stovall',
    dateLabel: '2 August 2002',
    year: 2002,
    kind: 'Obituary',
    branch: 'paternal-stovall',
    summary:
      'The Troy Messenger names her sons Fletcher and Peter, her daughter Christine, and Fletcher’s wife Corinne of St. Louis.',
    excerpt:
      'Survivors include two sons and their wives, Fletcher and Corinne Stovall of St. Louis, Missouri and Peter and Merle Anne Stovall of Mt. Home, Arkansas; daughter and her husband, Christine and Bob Green of Troy.',
    facts: [
      { label: 'Died', value: '31 July 2002, Troy, Alabama, age 95' },
      { label: 'Buried', value: '3 August 2002, Stoneville-Leland Cemetery' },
      { label: 'Husband', value: 'John A. Stovall Sr., who died before her' },
      { label: 'Names', value: 'Fletcher and Corinne Stovall of St. Louis' },
    ],
    personIds: ['gen4-willie-o-fletcher', 'gen3-william-fletcher-stovall-sr', 'gen3-corinne-stovall', 'gen4-john-askew-stovall-sr'],
    sourceTitle: 'The Troy Messenger, 2 August 2002',
    sourceUrl: 'https://www.troymessenger.com/news/obituaries-published-in-the-friday-aug-2-2002-edition-of-the-messenger-6661',
    relatedIds: ['fletcher-v-nemitz', 'transchemical'],
  },
  {
    id: 'transchemical',
    title: 'Founding of TransChemical',
    dateLabel: '1974',
    year: 1974,
    kind: 'Company history',
    branch: 'paternal-stovall',
    summary: 'Fletcher Stovall founded TransChemical, Inc. in St. Louis in 1974. It became a permitted distilled spirits plant in 1985.',
    excerpt: '1974: TransChemical, Inc. founded by Fletcher Stovall. 1985: TransChemical, Inc. becomes a permitted distilled spirits plant.',
    facts: [
      { label: 'Founded', value: '1974, St. Louis' },
      { label: 'Founder', value: 'Fletcher Stovall (William Fletcher Stovall Sr.)' },
      { label: '1985', value: 'Permitted distilled spirits plant' },
      { label: 'Filings', value: 'Transit Terminal, Inc. and TCI Products Co. name William Fletcher Stovall Sr. and Jr.' },
    ],
    personIds: ['gen3-william-fletcher-stovall-sr', 'gen2-william-fletcher-stovall-jr', 'gen1-william-fletcher-stovall-iii'],
    sourceTitle: 'Avantis (TransChemical) — Our History',
    sourceUrl: 'https://avantisusa.com/our-company/',
    relatedIds: ['fletcher-obituary'],
  },
  {
    id: 'city-of-baltimore',
    title: 'City of Baltimore passenger arrival',
    dateLabel: '24 April 1867',
    year: 1867,
    kind: 'Passenger arrival',
    branch: 'maternal-collett',
    summary:
      'Mary Elizabeth Heuston and her children, including Robert William Barrow Collett, arrived in New York from Liverpool to join John Collett in Atchison.',
    excerpt:
      '43P66 Robert William Barrow Collett born Liverpool 31 July 1860; sailed aboard “City of Baltimore” arriving New York 24 April 1867; naturalized 11 Jan 1916; died Cleveland, OH 1 Sept 1930; buried Mount Vernon Cemetery, Atchison, KS.',
    facts: [
      { label: 'Ship', value: 'City of Baltimore, sailing ship' },
      { label: 'Arrived', value: 'New York, 24 April 1867' },
      { label: 'From', value: 'Liverpool' },
      { label: 'Aboard', value: 'Mary Elizabeth Heuston, Robert William Barrow Collett, and sister Eliza' },
      { label: 'Bound for', value: 'Atchison, Kansas' },
      { label: 'Later', value: 'Naturalized 11 January 1916; dropped the name Robert' },
    ],
    personIds: ['gen6-robert-william-barrow-collett', 'gen7-mary-elizabeth-heuston', 'gen7-john-collett-1832'],
    sourceTitle: 'Collett Family History Archive, Part 43, Ref. 43P66',
    sourceUrl: 'https://collettfamilyhistory.co.uk/Part-43-The-Staffordshire-Line-to-Kentucky-and-Michigan-1870-to-2014-Rev.23i.htm',
    relatedIds: ['collett-archive', 'arlington-collett'],
  },
  {
    id: 'arlington-collett',
    title: 'Arlington burial of Lt. Col. William Barrow Collett Jr.',
    dateLabel: '17 May 1956',
    year: 1956,
    kind: 'Cemetery record',
    branch: 'maternal-collett',
    summary: 'Section 3, Grave 2206A. WWI aviator, WWII lieutenant colonel, banker. Vera Frances Groff is buried beside him.',
    excerpt:
      '43Q102 William Barrow Collett II born Atchison, KS 2 Sept 1895; WWI 139th & 12th Aero Squadrons; WWII Lt. Col. US Air Corps; died Evanston, IL 17 May 1956; buried Arlington National Cemetery Section 3 Grave 2206A.',
    facts: [
      { label: 'Died', value: '17 May 1956, Evanston, Illinois' },
      { label: 'Burial', value: 'Arlington National Cemetery, Section 3, Grave 2206A' },
      { label: 'WWI', value: '139th & 12th Aero Squadrons; ferry field at Gamaches; Orly' },
      { label: 'WWII', value: 'Captain to lieutenant colonel, 1942–1945; Dow Field, Bangor, and England' },
      { label: 'Beside him', value: 'Vera Frances Groff, died 22 October 1985, Wisconsin Rapids' },
    ],
    personIds: ['gen5-william-barrow-collett-jr', 'gen5-vera-frances-groff'],
    sourceTitle: 'Collett Family History Archive, Part 43, Ref. 43Q102',
    sourceUrl: 'https://collettfamilyhistory.co.uk/Part-43-The-Staffordshire-Line-to-Kentucky-and-Michigan-1870-to-2014-Rev.23i.htm',
    relatedIds: ['collett-archive', 'groff-obituary'],
  },
  {
    id: 'collett-archive',
    title: 'Collett Family History Archive, Part 43',
    dateLabel: '1640–2014',
    year: 1870,
    kind: 'Family archive',
    branch: 'maternal-collett',
    summary:
      'The Staffordshire line to Kentucky and Michigan. Groff Collett contributed the American branch. References run from 43I2 (Thomas, 1646) to 43T24 (Jamie Marie).',
    excerpt:
      '43T24 Jamie Marie Collett was born at Madison in Wisconsin on 16th August 1972, eldest of the four children of Kent Groff Collett and Constance Hagen; married Fletcher Stovall junior.',
    facts: [
      { label: 'Series', value: 'Part 43, Staffordshire to Kentucky and Michigan' },
      { label: 'Earliest ref.', value: '43I2 Thomas Collett, born Mavesyn Ridware, 1646' },
      { label: 'Verified through', value: 'John Collett, born 10 November 1764 (43M7)' },
      { label: 'Probable before', value: 'Generations 10–13, parish proximity and the Collett DNA study' },
      { label: 'Contributor', value: 'Groff Collett, Ref. 43R204' },
    ],
    personIds: ['gen13-thomas-collett-1646', 'gen4-groff-collett', 'gen2-jamie-marie-collett'],
    sourceTitle: 'Collett Family History — Part 43 (1870–2014)',
    sourceUrl: 'https://collettfamilyhistory.co.uk/Part-43-The-Staffordshire-Line-to-Kentucky-and-Michigan-1870-to-2014-Rev.23i.htm',
    relatedIds: ['city-of-baltimore', 'arlington-collett', 'groff-obituary'],
  },
  {
    id: 'groff-obituary',
    title: 'Obituary of Groff Collett',
    dateLabel: '28 December 2021',
    year: 2021,
    kind: 'Obituary',
    branch: 'maternal-collett',
    summary:
      'Ryan Funeral Home. Born Atchison, 1923; died De Pere at 98. Names his granddaughter Jamie (Fletcher, Jr.) Stovall.',
    excerpt:
      'Grandchildren include “Jamie (Fletcher, Jr.) Stovall”, linking the Collett and Stovall families.',
    facts: [
      { label: 'Born', value: '8 May 1923, Atchison, Kansas' },
      { label: 'Died', value: '28 December 2021, De Pere, Wisconsin, age 98' },
      { label: 'Parents', value: 'Vera Groff Collett and William Barrow Collett Jr.' },
      { label: 'Marriage', value: 'Lila Grace Wiggin, 29 June 1946, Oak Park, Illinois' },
      { label: 'Work', value: 'U.S. Navy 1944–1946; MIT 1949; vice president, Consolidated Papers, retired 1988' },
    ],
    personIds: ['gen4-groff-collett', 'gen4-lila-grace-wiggin', 'gen2-jamie-marie-collett', 'gen5-william-barrow-collett-jr'],
    sourceTitle: 'Ryan Funeral Home & Crematory — Groff Collett',
    sourceUrl: 'https://www.ryanfh.com/obituaries/groff-collett',
    relatedIds: ['collett-archive', 'arlington-collett'],
  },
  {
    id: 'john-stovold-caution',
    title: 'The unconfirmed John Stovold',
    dateLabel: 'about 1532',
    year: 1532,
    kind: 'Research caution',
    branch: 'paternal-stovall',
    summary:
      'Many trees list John Stovold of Surrey as the father of George Stovold (1555–1609). The Stovall name study says no record has been found to substantiate it.',
    excerpt:
      'While many family trees have this information and this person, there are no records found to substantiate this information.',
    facts: [
      { label: 'Traditional birth', value: 'About 1532, Surrey' },
      { label: 'Claim', value: 'Father of George Stovold (1555–1609)' },
      { label: 'Status', value: 'Needs confirmation' },
      { label: 'Why it is here', value: 'So the tree can show the tradition without treating it as proved' },
    ],
    personIds: ['gen14-john-stovold', 'gen13-george-stovold-sr'],
    sourceTitle: 'WikiTree — John Stovold (Stovold-33)',
    sourceUrl: 'https://www.wikitree.com/wiki/Stovold-33',
    relatedIds: ['thompson-stovall'],
  },
]

export const artifacts: Artifact[] = [...archiveArtifacts, ...recordArtifacts]

export function artifactsFor(filter: BranchFilter): Artifact[] {
  if (filter === 'all') return artifacts
  return artifacts.filter((artifact) => {
    if (artifact.branch === filter) return true
    return artifact.personIds.some((id) => {
      const person = people.find((candidate) => candidate.id === id)
      return person ? matchesBranch(person, filter) : false
    })
  })
}

export function artifactById(id: string): Artifact | undefined {
  return artifacts.find((artifact) => artifact.id === id)
}
