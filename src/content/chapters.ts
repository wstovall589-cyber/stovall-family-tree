export interface Footnote {
  id: string
  label: string
  url?: string
  detail: string
}

export type Block =
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string; cite: string }
  | { type: 'callout'; kicker: string; title: string; text: string; personId?: string }

export interface Chapter {
  id: string
  numeral: string
  kicker: string
  title: string
  blocks: Block[]
  notes: Footnote[]
}

export const chapters: Chapter[] = [
  {
    id: 'surrey',
    numeral: 'I',
    kicker: 'Stovall · 1555–1684',
    title: 'The Stovolds of Cranleigh and Albury',
    blocks: [
      {
        type: 'p',
        text: 'The documented paternal line begins in rural Surrey. George Stovold Sr. was born in 1555 at Cranleigh and died 16 February 1609. His wife was Lettice Stone, of Farley Green in Albury parish, who lived until 26 April 1646. Their generation is carried as probable: it rests on the Albury and Cranleigh pedigree used by WikiTree and by Neil D. Thompson’s English study, not on a record transcribed in this compilation.{{1}}',
      },
      {
        type: 'p',
        text: 'Their son George Stovold Jr. was born 11 October 1588 at Albury and died there on 26 February 1657, the same day the pedigree gives for his wife Margaret Farley of Farley Green. Margaret’s parents are named in his record as Richard Farley and Elizabeth Aldridge. This generation is also probable.{{1}}',
      },
      {
        type: 'p',
        text: 'The next George was baptized at Albury on 9 April 1623. On 15 October 1653 he married Joan Tickner, a daughter of Bartholomew Tickner and Millicent, herself baptized the same day in 1623. Joan was buried at Albury on 4 May 1675. George did not live to see his son grow up. He was buried in November 1665 — the record allows either the 3rd or the 8th — only weeks after Bartholomew’s birth, in the year of the Great Plague.{{2}}',
      },
      {
        type: 'p',
        text: 'One name sits behind George of 1555 and should not be mistaken for him. John Stovold, born about 1532, appears in many online trees as George’s father. The WikiTree Stovall Name Study says plainly that no record has been found to substantiate him. He is in this tree with a Needs confirmation badge, and he can be hidden from the fan.{{3}}',
      },
    ],
    notes: [
      {
        id: '1',
        label: 'WikiTree, Stoffold-8; Thompson, The Family of Bartholomew Stovall',
        url: 'https://www.wikitree.com/wiki/Stoffold-8',
        detail: 'George Stovold (1555–1609) and Lettice Stone; George Stovold Jr. (1588–1657) and Margaret Farley. Both generations are tagged probable in the compilation.',
      },
      {
        id: '2',
        label: 'George Stovold (1623–1665) and Joan Tickner',
        url: 'https://www.wikitree.com/wiki/Stoffold-8',
        detail: 'Baptism 9 April 1623, marriage 15 October 1653, burial November 1665. Joan Tickner now has her own profile, with the Tickner and Frauncis line back to about 1510.',
      },
      {
        id: '3',
        label: 'WikiTree, John Stovold (Stovold-33)',
        url: 'https://www.wikitree.com/wiki/Stovold-33',
        detail: '“While many family trees have this information and this person, there are no records found to substantiate this information.”',
      },
    ],
  },
  {
    id: 'booth',
    numeral: 'II',
    kicker: 'Stovall · 1665–1750',
    title: 'The Booth, and 318 acres on Deep Creek',
    blocks: [
      {
        type: 'quote',
        text: 'On 7 July 1684 Bartholomew, who signed with his mark, bound himself to merchant John Bright for four years and sailed on the Booth.',
        cite: 'Bartholomew Stovall’s compiled record',
      },
      {
        type: 'p',
        text: 'Bartholomew Stovall — the immigrant progenitor of the American family — was born 24 August 1665 in Albury Parish. Some records say 1664. He was christened on 11 November 1683. The next summer he signed, with a mark rather than a signature, a four-year indenture to John Bright to pay his passage. The ship was the Booth. He reached Jamestown late in 1684.{{1}}',
      },
      {
        type: 'p',
        text: 'On 8 August 1693 he married Anne Burton at St. John’s Church in Henrico County. Anne was an orphan of Thomas Burton of Cobbs. On 1 December 1699 the Henrico court recorded that Bartholomew, “who marryed one of the orphan’s of Thos. Burton, dec’d,” acknowledged receipt of his wife’s portion. Thomas Burton and Susannah have their own profiles. Burgess William Hatcher, Susannah’s father-in-law by her first marriage, is recorded beside them and was fined for supporting Bacon’s Rebellion.{{2}}',
      },
      {
        type: 'p',
        text: 'On 16 August 1715 Bartholomew patented 318 acres on the south side of the James at Deep Creek, then Henrico County, now Powhatan, about thirty miles west of Richmond. He signed his will on 14 June 1718 and died 1 May 1721 at Deep Creek. Anne died before 2 October 1736. Their son John, born about 1700 to 1702 in Henrico, carried the line north into Goochland, Lunenburg, and then, in 1750, to Grassy Creek in Granville County, North Carolina.{{1}}',
      },
    ],
    notes: [
      {
        id: '1',
        label: 'WikiTree, Stoffold-8, and Thompson’s Stovall genealogy',
        url: 'https://stovall.org/product/the-family-of-bartholomew-stovall-eight-generations-of-stovalls-in-england-and-america/',
        detail: 'Indenture of 7 July 1684, the Booth, the 1715 patent of 318 acres, death 1 May 1721.',
      },
      {
        id: '2',
        label: 'Henrico marriage and the 1699 court record',
        url: 'https://www.wikitree.com/wiki/Stoffold-8',
        detail: 'Marriage 8 August 1693; court entry of 1 December 1699 naming Anne as an orphan of Thomas Burton.',
      },
    ],
  },
  {
    id: 'revolution',
    numeral: 'III',
    kicker: 'Stovall · 1749–1845',
    title: 'A Granville County private, and the Iron Lady',
    blocks: [
      {
        type: 'p',
        text: 'John Stovall Sr. wrote his will on 29 July 1781. It was probated that November in Granville County (Deed Book I, pages 313–314). He had served in the 1754 county militia and gave patriotic service in the Revolution. His wife Dorcas signed a dower on a 1734 Goochland deed and is named in the will. Older trees call her Dorcas Drury, or sometimes Poole. DAR, SAR, and the WikiTree name study all say the maiden name is unproven. The badge on her profile is Verified for the woman in the records, not for a surname.{{1}}',
      },
      {
        type: 'p',
        text: 'Their son Josiah was born in 1749 in Henrico or Lunenburg County, Virginia. He served as a private in the Granville County Regiment of the North Carolina militia. The patriot numbers are DAR A110795 and NSSAR 299119. The compilation does not give a single enlistment day, so the timeline places the service across the war rather than on an invented date. After the war he held a grant in Wilkes County, later Lincoln County, Georgia, and died there on 20 November 1798, leaving Mary and a household of seventeen or eighteen children.{{2}}',
      },
      {
        type: 'quote',
        text: 'Known in Mississippi family lore as “The Iron Lady.”',
        cite: 'Mary “Polly” Hicks Stovall',
      },
      {
        type: 'p',
        text: 'Mary Hicks was born 20 November 1751 in Hanover County, Virginia, daughter of William Hicks and Sarah Reeves — both named in her record, neither given a profile here. She and Josiah married about 1768. After his death she led the family from Georgia to the Mississippi Territory about 1814, through Pike and Walthall counties and on to Hinds. She died 12 December 1845, aged 94, and is buried in the Ralph Stovall Family Cemetery near Byram. The stone, as transcribed, reads: wife of Josiah, born Virginia 20 November 1751, died 12 December 1845.{{3}}',
      },
      {
        type: 'callout',
        kicker: 'The direct son',
        title: 'William Stovall, 1780–1865',
        text: 'Born 18 April 1780 in Granville County, one of that large household. He married Cynthia Ann Tatom in Georgia in 1805, lived in Lawrence County, Alabama — the 1850 census places him there — and died 9 November 1865 at Verona, Lee County, Mississippi, aged 85. Cynthia, daughter of Abner Tatom and Mary Curren, died 24 June 1831.',
        personId: 'gen7-william-stovall',
      },
    ],
    notes: [
      {
        id: '1',
        label: 'Dorcas Stovall (Drury-216) and John’s 1781 will',
        url: 'https://www.wikitree.com/wiki/Drury-216',
        detail: 'Maiden name unproven. Will dated 29 July 1781, Granville County, North Carolina.',
      },
      {
        id: '2',
        label: 'WikiTree, Pvt. Josiah Stovall Sr. (Stovall-52)',
        url: 'https://www.wikitree.com/wiki/Stovall-52',
        detail: 'DAR Patriot Ancestor A110795; NSSAR Ancestor #299119. Died 20 November 1798, Lincoln County, Georgia.',
      },
      {
        id: '3',
        label: 'MSGenWeb, Ralph Stovall Family Cemetery',
        url: 'http://msgw.org/hinds/cem_ralph_stovall_fam.html',
        detail: 'Mary Hicks, wife of Josiah, born Virginia 20 November 1751, died 12 December 1845.',
      },
    ],
  },
  {
    id: 'delta',
    numeral: 'IV',
    kicker: 'Stovall · 1828–1958',
    title: 'A physician, a treasurer, and the name Fletcher',
    blocks: [
      {
        type: 'p',
        text: 'Dr. William Tatum Stovall was born 26 October 1828 in Moulton, Lawrence County, Alabama. He married Sara Clementine Ewing there on 20 May 1852. The 1860 census finds him in Pontotoc County, Mississippi. Sara died 12 May 1873. He married Lucy J. Ratliff on 7 October 1874 in Itawamba County; Lucy is named in his record and is not a separate profile. He died 5 December 1906 in Leland, Washington County, aged 78 — the start of the family’s long tie to the Leland and Greenville country.{{1}}',
      },
      {
        type: 'quote',
        text: 'Peter Simpson Stovall, 31st State Treasurer of Mississippi, Democratic, 15 January 1912 – 17 January 1916.',
        cite: 'List of Mississippi state treasurers',
      },
      {
        type: 'p',
        text: 'Peter Simpson Stovall, their son, was born 28 August 1863. Sources place the birth in Mississippi or in Lawrence County, Alabama; his parents were in Pontotoc County by 1860, and the conflict is left visible in his profile. He married Anna Read Askew on 1 November 1888 or 1889. Family records give them between thirteen and eighteen children. He lived at Clinton, in Hinds County — a postcard of “Home of P. S. Stovall, Clinton, Mississippi” is in the state archives — and at Greenville. Elected treasurer on 7 November 1911, he served until 17 January 1916 and finished fifth in the 1915 Democratic primary, with 6,706 votes. He died 12 September 1922.{{2}}',
      },
      {
        type: 'p',
        text: 'Anna was born 17 January 1871 in Panola County, daughter of Confederate veteran John Outlaw Askew and Mary Sophronia Read of Askew, the community named for the family. She died 21 March 1958 in Greenville. Her parents are named on her profile. They are not carried further in this compilation.{{3}}',
      },
      {
        type: 'p',
        text: 'Their son John Askew Stovall Sr. was born 14 February 1902 in Greenville. He was in the University of Mississippi class of 1924 and in Sigma Alpha Epsilon, Mississippi Gamma. The Greenville Delta Democrat-Times of 25 March 1946 names him Sheriff and Tax Collector of Washington County. He died in May 1957. His wife, Willie O. Fletcher, was born about 1907 in Mississippi. She is the source of the middle name carried by three Williams. Her mother was Mrs. N. E. Fletcher of Cleveland; Willie served as executor in Fletcher v. Nemitz, 186 So. 2d 232 (Miss. 1966). The father’s name is still open. Willie died 31 July 2002 in Troy, Alabama, aged 95, and was buried in Stoneville-Leland Cemetery.{{4}}',
      },
    ],
    notes: [
      {
        id: '1',
        label: 'WikiTree, Dr. William Tatum Stovall (Stovall-2)',
        url: 'https://www.wikitree.com/wiki/Stovall-2',
        detail: 'Born 26 October 1828, Moulton; died 5 December 1906, Leland. Marriage to Sara Clementine Ewing, 20 May 1852.',
      },
      {
        id: '2',
        label: 'Mississippi State Treasurer; Southern Kith and Kin; MDAH postcard',
        url: 'https://en.wikipedia.org/wiki/Mississippi_State_Treasurer',
        detail: 'Term 15 January 1912 – 17 January 1916. Scarborough gives the 7 November 1911 election. Postcard: “Home of P. S. Stovall, Clinton, Mississippi.”',
      },
      {
        id: '3',
        label: 'Find a Grave, John Outlaw Askew, memorial 21599334',
        url: 'https://www.findagrave.com/memorial/21599334/john_outlaw-askew',
        detail: 'Daughter Anna Read, born 17 January 1871. The 1921 Commercial Appeal names “Mrs. P. S. Stovall of Greenville, Miss.”',
      },
      {
        id: '4',
        label: 'Troy Messenger, 2 August 2002; Fletcher v. Nemitz',
        url: 'https://www.troymessenger.com/news/obituaries-published-in-the-friday-aug-2-2002-edition-of-the-messenger-6661',
        detail: 'Willie Fletcher Stovall, 95, died 31 July 2002. CourtListener: she was executor of Mrs. N. E. Fletcher of Cleveland.',
      },
    ],
  },
  {
    id: 'transchemical',
    numeral: 'V',
    kicker: 'Stovall · 1932–2026',
    title: 'Three Fletchers, and a company in St. Louis',
    blocks: [
      {
        type: 'quote',
        text: '1974: TransChemical, Inc. founded by Fletcher Stovall. 1985: TransChemical, Inc. becomes a permitted distilled spirits plant.',
        cite: 'Avantis company history',
      },
      {
        type: 'p',
        text: 'William Fletcher Stovall Sr. was born 26 September 1932 in Greenville. His mother’s 2002 obituary and his brothers’ notices place him, with his wife Corinne, in St. Louis. He founded TransChemical there in 1974. He remains, in the public record used here, a resident of Chesterfield. A MyLife summary gives the birth date 26 September 1932 and a past address at 419 East De Soto Avenue.{{1}}',
      },
      {
        type: 'p',
        text: 'Corinne Maxwell Stovall was born 29 June 1938. Her grandson confirmed the maiden name Maxwell on 22 December 2026. A Lee County voter record places Corinne M. Stovall, that birth date, in Fort Myers and associates her with William F. Stovall Sr. She also appears beside him in the 2002 and 2008 obituaries. Her parents, and the place of her birth, are not in the open records gathered here. That is the Maxwell frontier.{{2}}',
      },
      {
        type: 'p',
        text: 'Their son William Fletcher Stovall Jr. was born in Houston, Harris County, in 1968 or 1969 — the year is stated both ways in the family anchor, and the profile keeps the uncertainty. Missouri filings list him as president of TCI Products Co. and as director and treasurer of Transit Terminal, Inc., beside his father and beside Marilyn Stovall-Fitzgerald, whose exact relationship is still a question. He lives in Chesterfield. His wife is Jamie Marie Collett.{{3}}',
      },
      {
        type: 'p',
        text: 'William Fletcher Stovall III, who goes by Fletcher, lives in Kirkwood, in St. Louis County, and is National Sales Manager of the alcoholic-beverage division at TransChemical. He is the home person of this tree, and the anchor of the research dated 22 December 2026. The fan, the book, and the map are arranged around him.{{3}}',
      },
    ],
    notes: [
      {
        id: '1',
        label: 'Avantis history; MyLife public summary; Troy Messenger',
        url: 'https://avantisusa.com/our-company/',
        detail: 'Founded 1974 by Fletcher Stovall. Birth date 26 September 1932 from the MyLife summary cited in the compilation.',
      },
      {
        id: '2',
        label: 'Family anchor, 22 December 2026; Florida voter directory',
        url: 'https://www.floridavoterdirectory.com/person/118592378/corinne-m-stovall',
        detail: 'Maiden name Maxwell, confirmed by Fletcher. Born 29 June 1938. Parents unrecorded in this compilation.',
      },
      {
        id: '3',
        label: 'Transit Terminal and TCI filings; family anchor',
        url: 'https://exa.ai/library/legal/entity/4vm0t2sywx1',
        detail: 'William Fletcher Stovall Jr., director and treasurer. Houston birth year given as 1968 or 1969. Fletcher III resides in Kirkwood.',
      },
    ],
  },
  {
    id: 'staffordshire',
    numeral: 'VI',
    kicker: 'Collett · 1646–1867',
    title: 'From Mavesyn Ridware to the City of Baltimore',
    blocks: [
      {
        type: 'p',
        text: 'The maternal line is Jamie Marie Collett’s. Nine generations, back to John Collett born 10 November 1764, are verified. Four earlier generations, from 1646 to Benjamin Collett, are probable: parish proximity in Staffordshire, and the Collett DNA study, rather than a single baptism that names each father in a chain anyone has re-checked for this book. The badges say so.{{1}}',
      },
      {
        type: 'p',
        text: 'Thomas Collett was born in 1646 at Mavesyn Ridware and married Maria there in 1671 (Ref. 43I2). Their son William was baptized 3 December 1682, as Guilielmus, and was the father of Thomas by a second wife, also called Maria (Ref. 43J6). That Thomas was baptized 14 April 1717, moved to Brereton by his own 1796 account, and married Ellen Perkin at Rugeley on 10 February 1734 (Ref. 43K7). Benjamin, born about 1740 to 1744, married Sarah Malpas at Kings Bromley on 1 March 1764 and is called an iron slitter in the 1770 Staffordshire Quarter Sessions (Ref. 43L13). The wives Maria, Ellen, and Sarah are named in those records. They are not separate profiles.{{1}}',
      },
      {
        type: 'p',
        text: 'John Collett, Benjamin’s son, was baptized at Kinfare on 4 January 1766, farmed Snead Farm in Colwich, and was buried with Ann Winfield at St. Michael and All Angels. Their son John, born 25 October 1796 at Snead Farm, was the gentleman farmer and brewer of Great Haywood — a nineteenth-century echo, in the archive’s own words, of a descendant who would sell spirits in St. Louis. He married Mary Elizabeth Barrow of Wolverhampton on 25 June 1828. Her surname became the middle name Barrow. He died 10 October 1840, six weeks after a gig threw him; the Staffordshire Advertiser reported it.{{2}}',
      },
      {
        type: 'p',
        text: 'Their son John, born 9 December 1832 at Great Haywood and baptized at Colwich on 11 May 1834, worked as a merchant and broker in Liverpool and left for Atchison, Kansas, about 1865. His son Robert William Barrow Collett had been born in Liverpool on 31 July 1860. On 24 April 1867 the sailing ship City of Baltimore reached New York with Mary Elizabeth Heuston and the children, Robert and Eliza among them, bound for the father already in Kansas. Mary was the daughter of Robert Heuston of Tipperary and Elizabeth Tydd of England. She died in Kansas City on 15 December 1927, aged 90.{{3}}',
      },
    ],
    notes: [
      {
        id: '1',
        label: 'Collett Family History Archive, Part 43, 1640–1870',
        url: 'https://collettfamilyhistory.co.uk/Part-43-The-Staffordshire-Line-to-Kentucky-and-Michigan-1640-to-1870-Rev.18i.htm',
        detail: 'Refs. 43I2, 43J6, 43K7, 43L13, and 43M7. Generations before 1764 are probable.',
      },
      {
        id: '2',
        label: 'Part 43, Ref. 43N4 — John Collett of Great Haywood',
        url: 'https://collettfamilyhistory.co.uk/Part-43-The-Staffordshire-Line-to-Kentucky-and-Michigan-1640-to-1870-Rev.18i.htm',
        detail: 'Born 25 October 1796, married Mary Elizabeth Barrow 25 June 1828, died 10 October 1840.',
      },
      {
        id: '3',
        label: 'Part 43, Refs. 43O11 and 43P66 — the Atlantic crossing',
        url: 'https://collettfamilyhistory.co.uk/Part-43-The-Staffordshire-Line-to-Kentucky-and-Michigan-1870-to-2014-Rev.23i.htm',
        detail: 'City of Baltimore, arrived New York 24 April 1867. Robert naturalized 11 January 1916 and dropped the name Robert.',
      },
    ],
  },
  {
    id: 'aviator',
    numeral: 'VII',
    kicker: 'Collett · 1890–2021',
    title: 'Arlington, and a genealogist in Wisconsin',
    blocks: [
      {
        type: 'p',
        text: 'Robert became a citizen on 11 January 1916, at 55, and from then used William Barrow Collett. He died 1 September 1930 in Cleveland and was buried at Mount Vernon Cemetery in Atchison. His wife Annie Heermance was born 26 February 1855 at Glenco, New York, daughter of Henry Philip Heermance and Elizabeth Fonda, and is buried at Mount Vernon as well.{{1}}',
      },
      {
        type: 'quote',
        text: 'Buried at Arlington National Cemetery, Section 3, Grave 2206A.',
        cite: 'Lt. Col. William Barrow Collett Jr.',
      },
      {
        type: 'p',
        text: 'Their son was born 2 September 1895 in Atchison and attended Culver Military Academy. He trained with the Royal Flying Corps of Canada, was commissioned a second lieutenant at Fort Worth on 14 February 1918, and flew Nieuports in France with the 139th and 12th Aero Squadrons. He commanded the ferry-pilot landing field at Gamaches on the Somme, served at Orly after the Armistice, and turned down command of the Paris Peace Conference courier service in order to go home. He had met Vera Frances Groff in 1916 at the First National Bank of Nortonville. They married there on 3 September 1919. Vera, born 13 July 1890, was the daughter of William Downing Groff and Florence Lacy Webb.{{2}}',
      },
      {
        type: 'p',
        text: 'In April 1942 he returned to duty and served through 1945, rising from captain to lieutenant colonel: second-in-command at Dow Field in Bangor, the B-17 embarkation point, and three years in England. He died 17 May 1956 in Evanston. Vera died 22 October 1985 in Wisconsin Rapids and was buried beside him.{{2}}',
      },
      {
        type: 'p',
        text: 'Their son Groff Collett was born 8 May 1923 in Atchison, grew up in Detroit and in St. Joseph, Missouri, and took a mathematics degree at Kenyon. He served as a Navy electronic technician from 1944 to 1946, then finished an M.S. at MIT in 1949. On 29 June 1946 he married Lila Grace Wiggin in Oak Park. Lila was born 6 April 1923 in Pittsburgh, daughter of Parker Elloit Wiggin and Gladys Florence Wegele, and had met him at Denison in 1942. He retired in 1988 as vice president of Consolidated Papers in Wisconsin Rapids, was 1990 Citizen of the Year, and — this archive exists in large part because of it — wrote the American branch into Part 43 himself. He died 28 December 2021 in De Pere, aged 98, after 75 years of marriage. His daughter Tama Mobisson is the mother of the musician Jidenna Mobisson, which makes Jidenna a first cousin of Jamie Collett Stovall. That is the obituary’s family note, kept here because the compilation records it.{{3}}',
      },
    ],
    notes: [
      {
        id: '1',
        label: 'Part 43, Ref. 43P66',
        url: 'https://collettfamilyhistory.co.uk/Part-43-The-Staffordshire-Line-to-Kentucky-and-Michigan-1870-to-2014-Rev.23i.htm',
        detail: 'Naturalized 11 January 1916. Died Cleveland 1 September 1930. Annie Heermance, born Glenco, New York, 26 February 1855.',
      },
      {
        id: '2',
        label: 'Part 43, Ref. 43Q102 — Arlington',
        url: 'https://collettfamilyhistory.co.uk/Part-43-The-Staffordshire-Line-to-Kentucky-and-Michigan-1870-to-2014-Rev.23i.htm',
        detail: 'WWI squadrons, WWII service at Dow Field and in England, death 17 May 1956, Section 3 Grave 2206A.',
      },
      {
        id: '3',
        label: 'Groff Collett obituary, Ryan Funeral Home, 28 December 2021',
        url: 'https://www.ryanfh.com/obituaries/groff-collett',
        detail: 'Kenyon, MIT, Navy, Consolidated Papers, and granddaughter Jamie (Fletcher, Jr.) Stovall. Ref. 43R204.',
      },
    ],
  },
  {
    id: 'meeting',
    numeral: 'VIII',
    kicker: 'Collett · 1952–2026',
    title: 'Where the two lines meet',
    blocks: [
      {
        type: 'p',
        text: 'Kent Groff Collett was born 13 November 1952 in Appleton, Wisconsin. He attended Bucknell, took a marketing degree at the University of Wisconsin, and married Constance Hagen on 22 January 1972 at the Moravian Church in Wisconsin Rapids. They had four children — Jamie Marie, Roberta Ann, and the twins Jefferey Charles and Gregory Groff — and later divorced. Constance afterward married Bob Worden; a 2006 wedding notice places them at Oakville, Missouri, and Custer, Wisconsin. Her parents are not in this compilation.{{1}}',
      },
      {
        type: 'p',
        text: 'Jamie Marie Collett was born 16 August 1972 in Madison, the eldest of the four. She was in the Oakville Senior High School class of 1990 and lives in Chesterfield. Groff Collett’s obituary names her as granddaughter “Jamie (Fletcher, Jr.) Stovall,” which is the public link between the Staffordshire Colletts and the Surrey Stovalls. The archive’s own entry, Ref. 43T24, says the same.{{2}}',
      },
      {
        type: 'callout',
        kicker: 'One household',
        title: 'Kirkwood and Chesterfield',
        text: 'Fletcher’s father in Chesterfield, his mother Jamie beside him, his grandfather the founder of TransChemical, his grandmother Corinne Maxwell, and Fletcher himself in Kirkwood. Two English parishes — Albury and Mavesyn Ridware — meet in St. Louis County.',
        personId: 'gen1-william-fletcher-stovall-iii',
      },
      {
        type: 'p',
        text: 'Read the badges as you move. Verified means a primary record, an obituary, a cemetery transcription, a patriot file, or a family anchor is cited on the profile. Probable means the Collett archive or the Surrey pedigree places the person, with a reason recorded in the notes. Needs confirmation means the tradition is real and the proof is not. Nothing in this book was added to make the fan look fuller.',
      },
    ],
    notes: [
      {
        id: '1',
        label: 'Part 43, Ref. 43S121; St. Louis Call Newspapers, 25 July 2006',
        url: 'https://collettfamilyhistory.co.uk/Part-43-The-Staffordshire-Line-to-Kentucky-and-Michigan-1870-to-2014-Rev.23i.htm',
        detail: 'Marriage 22 January 1972, Moravian Church, Wisconsin Rapids. Connie and Bob Worden of Oakville and Custer.',
      },
      {
        id: '2',
        label: 'Ryan Funeral Home; Part 43, Ref. 43T24',
        url: 'https://www.ryanfh.com/obituaries/groff-collett',
        detail: 'Jamie Marie Collett, born Madison 16 August 1972, married Fletcher Stovall junior.',
      },
    ],
  },
]
