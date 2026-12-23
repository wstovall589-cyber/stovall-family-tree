import type { BranchFilter } from '../types'
import {
  branchOf,
  extractYear,
  formatDate,
  lineage,
  matchesBranch,
  people,
  shortName,
  type FamilyBranch,
} from './genealogy'

export interface TimelineEntry {
  id: string
  year: number
  yearLabel: string
  title: string
  text: string
  branch: FamilyBranch | 'context'
  kind: 'story' | 'vital'
  personIds: string[]
  context?: string
  suppressVital?: 'birth' | 'death'
}

const stories: TimelineEntry[] = [
  {
    id: 'friesland-1475',
    year: 1475,
    yearLabel: 'abt. 1475',
    title: 'Henne Jeltesz of Lutkewierum',
    text: 'The maternal Fonda line, carried as probable, reaches Henne Jeltesz and Sybbel of Lutkewierum, Friesland, about 1475 — eighteen generations back. Their child Both Hennedr was born in 1500. Benedictus Jacobs, manager of the Foyngha estate near Kollum in 1580, is on the same line.',
    branch: 'maternal-heermance-fonda',
    kind: 'story',
    personIds: ['gen18-henne-jeltesz', 'gen18-sybbel-unknown', 'gen17-both-hennedr', 'gen16-benedictus-jacobs'],
  },
  {
    id: 'friesland-1500',
    year: 1500,
    yearLabel: '1500',
    title: 'Both Hennedr of Lutkewierum',
    text: 'Both Hennedr, born in 1500 at Lutkewierum, and Jacob Harmens continue the Frisian line from Henne Jeltesz and Sybbel. Their descendants reach Jellis Douw Fonda of Eagum.',
    branch: 'maternal-heermance-fonda',
    kind: 'story',
    personIds: ['gen17-both-hennedr', 'gen17-jacob-harmens', 'gen18-henne-jeltesz'],
  },
  {
    id: 'frauncis-1510',
    year: 1510,
    yearLabel: 'c. 1510',
    title: 'Bartholomew Frauncis of Albury',
    text: 'Bartholomew Frauncis, about 1510–1571, is the earliest Surrey ancestor on the Tickner side. His daughter Alice married Thomas Tickner at Albury in 1564. The line reaches Joan Tickner, mother of the Virginia immigrant.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen14-bartholomew-frauncis', 'gen13-alice-frauncis', 'gen13-thomas-tickner'],
  },
  {
    id: 'fonda-1651',
    year: 1651,
    yearLabel: '1651',
    title: 'A distillery petition in Greenbush',
    text: 'On 19 October 1651 Jellis Douw Fonda, born in Eagum, Friesland, asked the Rensselaerswyck court for permission to distill liquor in Greenbush, in Evert Pels’s house next to the brewery. Schepen Evert Evertsen Pels is also a direct ancestor, through Clara Pels. In 1664 Douw Jellis Fonda helped sell the distiller’s kettles.',
    branch: 'maternal-heermance-fonda',
    kind: 'story',
    personIds: ['gen13-jellis-douw-fonda', 'gen12-douw-jellis-fonda', 'gen12-evert-evertsen-pels', 'gen11-clara-pels'],
  },
  {
    id: 'hatcher-1676',
    year: 1676,
    yearLabel: '1676',
    title: 'A burgess fined after Bacon’s Rebellion',
    text: 'Burgess William Hatcher of Henrico, too old to fight in Bacon’s Rebellion, was publicly censured and fined by Governor Berkeley for supporting it. Henrico marker HC-46 records his land at Varina and Turkey Island. He is Susannah’s father-in-law by her first marriage, not Anne Burton’s legal father in the 1699 court record.',
    branch: 'paternal-burton-hatcher',
    kind: 'story',
    personIds: ['gen12-william-hatcher-sr', 'gen11-william-hatcher-jr', 'gen11-susannah-hatcher-burton', 'gen10-anne-burton'],
  },
  {
    id: 'mcwhorter-1776',
    year: 1776,
    yearLabel: '1776',
    title: 'A third Revolutionary War patriot',
    text: 'Pvt. John McWhorter of Rowan County, North Carolina served in the South Carolina Militia. He is the third Revolutionary War patriot in Fletcher’s direct line, with Pvt. Josiah Stovall Sr. and Capt. Johannes Abraham Fonda. His father, Lt. Hance Campbell McWhorter, was born in Pencader, Delaware.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen8-john-mcwhorter', 'gen9-hance-campbell-mcwhorter-sr', 'gen10-john-j-mcwhorter'],
  },
  {
    id: 'sixteen-children',
    year: 1888,
    yearLabel: '1888',
    title: 'Sixteen children in the Stovall household',
    text: 'Peter Simpson Stovall and Anna Read Askew married on 1 November 1888 in Longtown, Panola County. The compilation records all sixteen of their children, born from 1888 to 1913, including John Askew Stovall Sr.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen5-peter-simpson-stovall', 'gen5-anna-read-askew', 'gen4-john-askew-stovall-sr'],
  },
  {
    id: 'webb-groff',
    year: 1887,
    yearLabel: '1887',
    title: 'Webb & Groff of Nortonville',
    text: 'William Downing Groff clerked in Dr. Ralph DeWit Webb’s Nortonville drugstore, became his junior partner, and married Webb’s daughter Florence Lacy Webb. Their son Webb William Groff carried the physician’s name.',
    branch: 'maternal-groff-wiggin',
    kind: 'story',
    personIds: ['gen6-william-d-groff', 'gen7-ralph-dewit-webb', 'gen6-florence-webb'],
  },
  {
    id: 'cranleigh-1555',
    year: 1555,
    yearLabel: '1555',
    title: 'George Stovold of Cranleigh',
    text: 'George Stovold Sr., the earliest generation with specific Surrey parish dates in this compilation, was born in Cranleigh, Surrey. He married Lettice Stone.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen13-george-stovold-sr'],
    suppressVital: 'birth',
  },
  {
    id: 'albury-1623',
    year: 1623,
    yearLabel: '1623',
    title: 'A baptism at Albury',
    text: 'George Stovold, father of the Virginia immigrant, was baptized on 9 April 1623 at Albury (Alborough), Surrey.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen11-george-stovold'],
    suppressVital: 'birth',
  },
  {
    id: 'tickner-1653',
    year: 1653,
    yearLabel: '1653',
    title: 'George Stovold and Joan Tickner',
    text: 'George Stovold married Joan Tickner at Albury, Surrey, on 15 October 1653. Joan was baptized 9 April 1623 and buried 4 May 1675. Her Tickner and Frauncis parents are now their own profiles, back to Bartholomew Frauncis of Albury, about 1510.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen11-george-stovold'],
  },
  {
    id: 'bartholomew-birth',
    year: 1665,
    yearLabel: '1665',
    title: 'Bartholomew is born; his father is buried',
    text: 'Bartholomew Stovall was born 24 August 1665 in Albury Parish (some records say 1664; christened 11 November 1683). His father George was buried in November 1665, weeks later, during the year of the Great Plague.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen10-bartholomew-stovall', 'gen11-george-stovold'],
    context: 'The plague note is George Stovold’s own record, not a separate claim about the household.',
    suppressVital: 'birth',
  },
  {
    id: 'collett-1646',
    year: 1646,
    yearLabel: '1646',
    title: 'Thomas Collett of Mavesyn Ridware',
    text: 'Thomas Collett, earliest named ancestor of the Staffordshire line in Part 43 (Ref. 43I2), was born at Mavesyn Ridware and married Maria there in 1671.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen13-thomas-collett-1646'],
    suppressVital: 'birth',
  },
  {
    id: 'booth-1684',
    year: 1684,
    yearLabel: '1684',
    title: 'The Booth sails for Jamestown',
    text: 'On 7 July 1684 Bartholomew, who signed with his mark, bound himself by indenture to merchant John Bright for four years. He sailed aboard the Booth and reached Jamestown, Virginia, late that year.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen10-bartholomew-stovall'],
    context: 'This is the documented arrival of the American Stovall progenitor.',
  },
  {
    id: 'marriage-1693',
    year: 1693,
    yearLabel: '1693',
    title: 'Marriage at St. John’s Church',
    text: 'Bartholomew Stovall married Anne Burton, orphan of Thomas Burton, on 8 August 1693 in Henrico County, Virginia. On 1 December 1699 the county court noted that he had married one of the orphans of Thomas Burton, deceased, and acknowledged his wife’s portion.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen10-bartholomew-stovall', 'gen10-anne-burton'],
  },
  {
    id: 'deep-creek-1715',
    year: 1715,
    yearLabel: '1715',
    title: '318 acres on Deep Creek',
    text: 'On 16 August 1715 Bartholomew received a Virginia land grant for 318 acres on the south side of the James River at Deep Creek, then Henrico County, now Powhatan County.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen10-bartholomew-stovall'],
  },
  {
    id: 'grassy-creek',
    year: 1750,
    yearLabel: '1750',
    title: 'Grassy Creek, Granville County',
    text: 'John Stovall Sr. settled on Grassy Creek in Granville County, North Carolina, after holding land on Deep Creek in Goochland County and Couch’s Creek in Lunenburg County. He served in the 1754 Granville County militia.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen9-john-stovall-sr'],
  },
  {
    id: 'malpas-1764',
    year: 1764,
    yearLabel: '1764',
    title: 'Benjamin Collett and Sarah Malpas',
    text: 'Benjamin Collett married Sarah Malpas at Kings Bromley on 1 March 1764. Their son John Collett was born 10 November 1764 and baptized at Kinfare (Kinver) on 4 January 1766. Benjamin is recorded in the 1770 Staffordshire Quarter Sessions as an iron slitter of Kings Bromley.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen10-benjamin-collett', 'gen9-john-collett-1764'],
  },
  {
    id: 'revolution',
    year: 1776,
    yearLabel: '1775–1783',
    title: 'A private in the Granville County Regiment',
    text: 'Pvt. Josiah Stovall Sr. served in the Granville County Regiment, North Carolina Militia, during the American Revolution. He is DAR Patriot Ancestor #A110795 and NSSAR Patriot Ancestor #299119.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen8-josiah-stovall-sr'],
    context: 'The dossier documents the service and the patriot numbers. It does not give a single enlistment day.',
  },
  {
    id: 'will-1781',
    year: 1781,
    yearLabel: '1781',
    title: 'John Stovall’s Granville County will',
    text: 'John Stovall Sr.’s will is dated 29 July 1781 and was probated in November 1781 (Granville County, North Carolina, Deed Book I, pp. 313–314). Dorcas is named in it. Her maiden name remains unproven.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen9-john-stovall-sr', 'gen9-dorcas-stovall'],
    suppressVital: 'death',
  },
  {
    id: 'georgia-1805',
    year: 1805,
    yearLabel: '1805',
    title: 'A marriage in Georgia',
    text: 'William Stovall married Cynthia Ann Tatom in Georgia in 1805. Cynthia was the daughter of Abner Tatom and Mary Curren.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen7-william-stovall', 'gen7-cynthia-ann-tatom'],
  },
  {
    id: 'iron-lady',
    year: 1814,
    yearLabel: 'c. 1814',
    title: 'The Iron Lady goes west',
    text: 'After Josiah’s death in Lincoln County, Georgia, in 1798, Mary “Polly” Hicks — remembered in Mississippi family lore as “The Iron Lady” — led her family from Georgia to the Mississippi Territory about 1814. She lived to 94.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen8-mary-polly-hicks', 'gen8-josiah-stovall-sr'],
  },
  {
    id: 'moulton-1828',
    year: 1828,
    yearLabel: '1828',
    title: 'A physician is born in Moulton',
    text: 'Dr. William Tatum Stovall was born 26 October 1828 in Moulton, Lawrence County, Alabama. He married Sara Clementine Ewing there on 20 May 1852.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen6-william-tatum-stovall', 'gen6-sara-clementine-ewing'],
    suppressVital: 'birth',
  },
  {
    id: 'gig-1840',
    year: 1840,
    yearLabel: '1840',
    title: 'The brewer of Great Haywood',
    text: 'John Collett, gentleman farmer and brewer at Great Haywood, died 10 October 1840, age 44, six weeks after he was thrown from his horse-drawn gig. The Staffordshire Advertiser reported the accident. Mary Elizabeth Barrow, his wife, is the source of the Barrow middle name.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen8-john-collett-1796', 'gen8-mary-elizabeth-barrow'],
    suppressVital: 'death',
  },
  {
    id: 'polly-1845',
    year: 1845,
    yearLabel: '1845',
    title: 'Mary Hicks Stovall is buried near Byram',
    text: 'Mary Hicks, wife of Josiah, was born in Virginia on 20 November 1751 and died 12 December 1845 in Hinds County, Mississippi. She is buried in the Ralph Stovall Family Cemetery near Byram.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen8-mary-polly-hicks'],
    suppressVital: 'death',
  },
  {
    id: 'liverpool-1860',
    year: 1860,
    yearLabel: '1860',
    title: 'A Collett son is born in Liverpool',
    text: 'Robert William Barrow Collett was born 31 July 1860 in Liverpool. His father, John Collett of Great Haywood, was working there as a merchant and broker before emigrating to Atchison, Kansas, about 1865.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen6-robert-william-barrow-collett', 'gen7-john-collett-1832'],
    suppressVital: 'birth',
  },
  {
    id: 'baltimore-1867',
    year: 1867,
    yearLabel: '1867',
    title: 'City of Baltimore reaches New York',
    text: 'On 24 April 1867 the sailing ship City of Baltimore arrived in New York from Liverpool. Aboard were Mary Elizabeth Heuston and her children, including young Robert William Barrow Collett, going on to Atchison to join John Collett.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen7-mary-elizabeth-heuston', 'gen6-robert-william-barrow-collett', 'gen7-john-collett-1832'],
  },
  {
    id: 'askew-1888',
    year: 1888,
    yearLabel: '1888/89',
    title: 'Peter Simpson Stovall marries Anna Read Askew',
    text: 'Peter Simpson Stovall married Anna Read Askew on 1 November 1888 or 1889. She was the daughter of Confederate veteran John Outlaw Askew and Mary Sophronia Read of Askew, Panola County, Mississippi — the community named for her family.',
    branch: 'paternal-askew-outlaw-read',
    kind: 'story',
    personIds: ['gen5-peter-simpson-stovall', 'gen5-anna-read-askew'],
  },
  {
    id: 'treasurer',
    year: 1912,
    yearLabel: '1912–1916',
    title: 'Mississippi’s 31st state treasurer',
    text: 'Peter Simpson Stovall, a Democrat, served as the 31st State Treasurer of Mississippi from 15 January 1912 to 17 January 1916. In the 1915 Democratic gubernatorial primary he finished fifth, with 6,706 votes.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen5-peter-simpson-stovall'],
  },
  {
    id: 'nieuport-1918',
    year: 1918,
    yearLabel: '1918',
    title: 'Nieuports over France',
    text: 'William Barrow Collett Jr. trained with the Royal Flying Corps of Canada, was commissioned a second lieutenant at Fort Worth on 14 February 1918, and flew rotary-engine Nieuports in France with the 139th and 12th Aero Squadrons. He commanded the ferry-pilot field at Gamaches on the Somme and served after the Armistice at Orly.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen5-william-barrow-collett-jr'],
    context: 'First World War aviation, as recorded in the Collett Family History Archive (Ref. 43Q102).',
  },
  {
    id: 'nortonville-1919',
    year: 1919,
    yearLabel: '1919',
    title: 'A wedding in Nortonville',
    text: 'William Barrow Collett Jr. married Vera Frances Groff on 3 September 1919 in Nortonville, Kansas. They had met in 1916 while he worked at the First National Bank of Nortonville. Vera was the daughter of William Downing Groff and Florence Lacy Webb.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen5-william-barrow-collett-jr', 'gen5-vera-frances-groff'],
  },
  {
    id: 'fletcher-sr-1932',
    year: 1932,
    yearLabel: '1932',
    title: 'William Fletcher Stovall is born in Greenville',
    text: 'William Fletcher Stovall Sr. was born 26 September 1932 in Greenville, Washington County, Mississippi, son of John Askew Stovall Sr. and Willie O. Fletcher.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen3-william-fletcher-stovall-sr', 'gen4-john-askew-stovall-sr', 'gen4-willie-o-fletcher'],
    suppressVital: 'birth',
  },
  {
    id: 'navy-1944',
    year: 1944,
    yearLabel: '1944–1946',
    title: 'Groff Collett in the Navy',
    text: 'Groff Collett interrupted Kenyon College to serve in the U.S. Navy as an electronic technician from 1944 to 1946. He later earned an M.S. in Business and Engineering Administration from MIT in 1949.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen4-groff-collett'],
    context: 'Second World War service, from his 2021 obituary and the family archive.',
  },
  {
    id: 'sheriff-1946',
    year: 1946,
    yearLabel: '1946',
    title: 'Sheriff of Washington County',
    text: 'The Greenville Delta Democrat-Times of 25 March 1946 names John A. Stovall as Sheriff and Tax Collector of Washington County, Mississippi.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen4-john-askew-stovall-sr'],
  },
  {
    id: 'oak-park-1946',
    year: 1946,
    yearLabel: '1946',
    title: 'Seventy-five years begin in Oak Park',
    text: 'Groff Collett married Lila Grace Wiggin on 29 June 1946 in Oak Park, Illinois. They had met at Denison in 1942. The marriage lasted 75 years.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen4-groff-collett', 'gen4-lila-grace-wiggin'],
  },
  {
    id: 'arlington-1956',
    year: 1956,
    yearLabel: '1956',
    title: 'Arlington, Section 3, Grave 2206A',
    text: 'Lt. Col. William Barrow Collett Jr. died 17 May 1956 in Evanston, Illinois. He had returned to duty in 1942 as a captain, major, and lieutenant colonel, second-in-command at Dow Field, Bangor — a B-17 embarkation point — and for three years in England. He is buried at Arlington National Cemetery. Vera was buried beside him after her death in 1985.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen5-william-barrow-collett-jr', 'gen5-vera-frances-groff'],
    context: 'Second World War aviation service, Ref. 43Q102.',
    suppressVital: 'death',
  },
  {
    id: 'moravian-1972',
    year: 1972,
    yearLabel: '1972',
    title: 'Jamie Marie Collett is born',
    text: 'Kent Groff Collett married Constance Hagen on 22 January 1972 at the Moravian Church in Wisconsin Rapids. Their eldest child, Jamie Marie Collett, was born 16 August 1972 in Madison, Wisconsin.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen2-jamie-marie-collett', 'gen3-kent-groff-collett', 'gen3-constance-hagen'],
    suppressVital: 'birth',
  },
  {
    id: 'transchemical',
    year: 1974,
    yearLabel: '1974',
    title: 'TransChemical is founded',
    text: 'Fletcher Stovall founded TransChemical, Inc. in St. Louis in 1974. In 1985 it became a permitted distilled spirits plant. Three generations of the family now live and work in the St. Louis area.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen3-william-fletcher-stovall-sr', 'gen2-william-fletcher-stovall-jr', 'gen1-william-fletcher-stovall-iii'],
  },
  {
    id: 'willie-2002',
    year: 2002,
    yearLabel: '2002',
    title: 'Willie Fletcher Stovall',
    text: 'Willie Fletcher Stovall died 31 July 2002 in Troy, Alabama, at 95. She was buried 3 August 2002 in Stoneville-Leland Cemetery. Her obituary names her son Fletcher and his wife Corinne Stovall of St. Louis. She is the source of the Fletcher middle name.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen4-willie-o-fletcher', 'gen3-william-fletcher-stovall-sr', 'gen3-corinne-stovall'],
    suppressVital: 'death',
  },
  {
    id: 'groff-2021',
    year: 2021,
    yearLabel: '2021',
    title: 'Groff Collett, genealogist',
    text: 'Groff Collett died 28 December 2021 in De Pere, Wisconsin, at 98. He had retired in 1988 as vice president of Consolidated Papers and was named 1990 Citizen of the Year. He documented this American branch for the Collett Family History Archive. His obituary lists granddaughter Jamie (Fletcher, Jr.) Stovall.',
    branch: 'maternal-collett',
    kind: 'story',
    personIds: ['gen4-groff-collett', 'gen2-jamie-marie-collett'],
    suppressVital: 'death',
  },
  {
    id: 'kirkwood-2026',
    year: 2026,
    yearLabel: '2026',
    title: 'The record compiled for Fletcher',
    text: 'On 22 December 2026 William Fletcher Stovall III, of Kirkwood, Missouri, anchored this compilation: his father’s Houston birth, his grandfather’s 1932 Mississippi birth, Corinne’s maiden name Maxwell, and his mother’s maiden name Collett.',
    branch: 'paternal-stovall',
    kind: 'story',
    personIds: ['gen1-william-fletcher-stovall-iii'],
  },
]

function vitalEntries(): TimelineEntry[] {
  const suppressed = new Set(stories.filter((story) => story.suppressVital).map((story) => `${story.suppressVital}:${story.personIds[0]}`))
  const rows: TimelineEntry[] = []
  for (const person of people) {
    const birthYear = extractYear(person.birth_date)
    if (birthYear && !suppressed.has(`birth:${person.id}`)) {
      const place = person.birth_place ? `, ${person.birth_place}` : ''
      rows.push({
        id: `birth-${person.id}`,
        year: birthYear,
        yearLabel: String(birthYear),
        title: `${shortName(person.name)} is born`,
        text: `${formatDate(person.birth_date)}${place}.`,
        branch: branchOf(person),
        kind: 'vital',
        personIds: [person.id],
      })
    }
    const deathYear = extractYear(person.death_date)
    if (person.death_date && deathYear && !/unknown/i.test(person.death_date) && !suppressed.has(`death:${person.id}`)) {
      const place = person.death_place ? `, ${person.death_place}` : ''
      rows.push({
        id: `death-${person.id}`,
        year: deathYear,
        yearLabel: String(deathYear),
        title: `${shortName(person.name)} dies`,
        text: `${formatDate(person.death_date)}${place}.`,
        branch: branchOf(person),
        kind: 'vital',
        personIds: [person.id],
      })
    }
  }
  return rows
}

const vitals = vitalEntries()

export function timelineEntries(filter: BranchFilter, mode: 'story' | 'all'): TimelineEntry[] {
  const pool = mode === 'story' ? stories : [...stories, ...vitals]
  return pool
    .filter((entry) => {
      if (filter === 'all') return true
      if (entry.branch === filter) return true
      return entry.personIds.some((id) => {
        const person = people.find((candidate) => candidate.id === id)
        return person ? matchesBranch(person, filter) : false
      })
    })
    .sort((a, b) => a.year - b.year || a.title.localeCompare(b.title))
}

export function entryMatchesQuery(entry: TimelineEntry, query: string): boolean {
  const hay = `${entry.title} ${entry.text} ${entry.yearLabel}`.toLowerCase()
  return hay.includes(query.trim().toLowerCase())
}

export const compiledLabel = new Date(`${lineage.compiled_date}T00:00:00`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})
