import type { Person } from '../types'

export interface Biography {
  summaryLine: string
  paragraphs: string[]
  lifeHighlights: { label: string; value: string }[]
  openDetails: string[]
  side: 'Stovall' | 'Collett'
}

export const biographies: Record<string, Biography> = {
  "gen1-william-fletcher-stovall-iii": {
    summaryLine: "National Sales Manager, Alcoholic Beverage Division, TransChemical, Inc",
    paragraphs: [
      "Resides in Kirkwood, Missouri (St. Louis County). Provided starting anchors on Dec 22, 2026 (paternal Stovall line, grandmother Corinne Maxwell, mother's maiden name Collett).",
    ],
    lifeHighlights: [
      { label: "Birth", value: "Living · United States" },
      { label: "Recorded role", value: "National Sales Manager, Alcoholic Beverage Division, TransChemical, Inc." },
      { label: "Parents", value: "William Fletcher Stovall Jr. and Jamie Marie Collett" },
    ],
    openDetails: ["Schools, cities he has lived in, and a favorite family story.", "A photograph he is happy to share with the tree."],
    side: 'Stovall',
  },
  "gen1-dylan-thomas-stovall": {
    summaryLine: "Brother of William Fletcher Stovall III (Fletcher Stovall); son of William Fletcher Stovall Jr",
    paragraphs: [
      "Brother of William Fletcher Stovall III (Fletcher Stovall); son of William Fletcher Stovall Jr. and Jamie Marie Collett (Stovall). Born in 2001 (living).",
    ],
    lifeHighlights: [
      { label: "Birth", value: "2001 · United States" },
      { label: "Parents", value: "William Fletcher Stovall Jr. and Jamie Marie Collett" },
    ],
    openDetails: ["Where he was born, and schools or cities the family wants recorded.", "A memory or photograph from Fletcher or his parents."],
    side: 'Stovall',
  },
  "gen1-teagan-fitzgerald": {
    summaryLine: "Daughter of Marilyn Stovall FitzGerald and James ('Jim') Fitzgerald; first cousin of William Fletcher Stovall III (Fletcher Stovall) and Dyl",
    paragraphs: [
      "Daughter of Marilyn Stovall FitzGerald and James ('Jim') Fitzgerald; first cousin of William Fletcher Stovall III (Fletcher Stovall) and Dylan Thomas Stovall. Confirmed by Fletcher Stovall (Dec 23, 2026) and named among the grandchildren in grandmother Corinne M. Stovall's September 2023 obituary.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "United States" },
      { label: "Parents", value: "Marilyn Stovall FitzGerald and James Fitzgerald" },
    ],
    openDetails: ["A birth year and the places she has lived, if the family wants them in the tree.", "A memory from Marilyn, Jim, or her cousins."],
    side: 'Stovall',
  },
  "gen2-william-fletcher-stovall-jr": {
    summaryLine: "President, TCI Products Co · Houston",
    paragraphs: [
      "Resides in Chesterfield, Missouri (St. Louis County). Public corporate filings list him as Director/Treasurer of Transit Terminal, Inc. alongside William Fletcher Stovall Sr. and Marilyn Stovall-Fitzgerald.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1968 (1968 or 1969 per user) · Houston, Harris County, Texas" },
      { label: "Spouse", value: "Jamie Marie Collett (Stovall)" },
      { label: "Recorded role", value: "President, TCI Products Co.; Director & Treasurer, Transit Terminal, Inc." },
      { label: "Parents", value: "William Fletcher Stovall Sr. and Corinne Maxwell Stovall" },
    ],
    openDetails: ["Whether he was born in 1968 or 1969, and the school years the family wants kept.", "A story about Transit Terminal or life in Chesterfield."],
    side: 'Stovall',
  },
  "gen2-jamie-marie-collett": {
    summaryLine: "Madison",
    paragraphs: [
      "Born August 16, 1972 in Madison, Wisconsin; eldest of four children of Kent Groff Collett and Constance Hagen. Attended Oakville Senior High School in St. Louis County, Missouri (class of 1990). Resides in Chesterfield, Missouri. Confirmed as granddaughter 'Jamie (Fletcher, Jr.) Stovall' in the December 2021 obituary of Groff Collett and in the Collett Family History Archive (Ref. 43T24).",
      "Fletcher adds a personal note that is not in the public record: his mother loves puzzles, cooking, and Pilates.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1972-08-16 · Madison, Dane County, Wisconsin" },
      { label: "Spouse", value: "William Fletcher Stovall Jr." },
      { label: "Parents", value: "Kent Groff Collett and Constance 'Connie' Hagen" },
    ],
    openDetails: ["College years, work, and any places beyond Madison, Oakville, and Chesterfield.", "Recipes, puzzle memories, or Pilates stories the family wants written down."],
    side: 'Collett',
  },
  "gen2-marilyn-stovall-fitzgerald": {
    summaryLine: "Majority Owner, TransChemical, Inc",
    paragraphs: [
      "Sister of William Fletcher Stovall Jr. and daughter of William Fletcher Stovall Sr. and Corinne Maxwell Stovall (confirmed by nephew Fletcher Stovall, Dec 22, 2026). Married to James ('Jim') Fitzgerald; mother of Teagan Fitzgerald (confirmed by Fletcher Stovall, Dec 23, 2026, and Corinne M. Stovall's Sep 2023 obituary). Purchased majority interest in TransChemical, Inc.",
      "in 2016, leading to WBENC women-owned business certification in 2017; also listed as Director & Secretary of Transit Terminal, Inc. alongside William Fletcher Stovall Sr. and Jr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "United States" },
      { label: "Spouse", value: "James Fitzgerald (Jim FitzGerald)" },
      { label: "Recorded role", value: "Majority Owner, TransChemical, Inc. (since 2016); Director & Secretary, Transit Terminal, Inc." },
      { label: "Parents", value: "William Fletcher Stovall Sr. and Corinne Maxwell Stovall" },
    ],
    openDetails: ["A birth date and the cities she has called home.", "How the 2016 purchase of TransChemical looked from inside the family."],
    side: 'Stovall',
  },
  "gen2-james-fitzgerald": {
    summaryLine: "Husband of Marilyn Stovall FitzGerald and father of Teagan Fitzgerald (confirmed by Fletcher Stovall, Dec 23, 2026)",
    paragraphs: [
      "Husband of Marilyn Stovall FitzGerald and father of Teagan Fitzgerald (confirmed by Fletcher Stovall, Dec 23, 2026). Named as 'Jim FitzGerald' in mother-in-law Corinne M. Stovall's September 2023 obituary; also father of Wilson Frederick FitzGerald (listed among Corinne's grandchildren in her obituary).",
    ],
    lifeHighlights: [
      { label: "Birth", value: "United States" },
      { label: "Spouse", value: "Marilyn Stovall FitzGerald (Marilyn Stovall)" },
    ],
    openDetails: ["Birth date, hometown, and work the family wants recorded.", "A note about Wilson Frederick FitzGerald, who is named in Corinne’s obituary but does not yet have his own profile."],
    side: 'Stovall',
  },
  "gen2-roberta-ann-collett": {
    summaryLine: "Wisconsin Rapids",
    paragraphs: [
      "Born May 19, 1977 in Wisconsin Rapids, Wisconsin; second of four children of Kent Groff Collett and Constance 'Connie' Hagen and sister of Jamie Marie Collett (Stovall). Married Matthew Neuwirth on January 11, 2003 in St. Louis, Missouri (son Nicolas David Neuwirth, b. Feb 12, 2008). Named 'Roberta (Matthew) Neuwirth' in grandfather Groff Collett's December 2021 obituary. Collett Family History Archive Ref. 43T25.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1977-05-19 · Wisconsin Rapids, Wood County, Wisconsin" },
      { label: "Spouse", value: "Matthew Neuwirth (m. Jan 11, 2003, St. Louis, MO)" },
      { label: "Parents", value: "Kent Groff Collett and Constance 'Connie' Hagen" },
    ],
    openDetails: ["Schools, work, and where she and Matthew have lived.", "A memory of Nicolas, or of growing up with Jamie and the twins."],
    side: 'Collett',
  },
  "gen2-jefferey-charles-collett": {
    summaryLine: "Account Manager, Von Hoffmann Corp · Fond du Lac",
    paragraphs: [
      "Born December 3, 1978 in Fond du Lac, Fond du Lac County, Wisconsin; twin brother of Gregory Groff Collett and brother of Jamie Marie Collett (Stovall), son of Kent Groff Collett and Constance 'Connie' Hagen. Married Christina ('Chrissy') Brianne DeVenney on July 29, 2006 at First Christian Church in Columbia, Missouri. Named 'Jefferey (Chrissy) Collett' in grandfather Groff Collett's December 2021 obituary.",
      "Collett Family History Archive Ref. 43T26.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1978-12-03 · Fond du Lac, Fond du Lac County, Wisconsin" },
      { label: "Spouse", value: "Christina 'Chrissy' Brianne DeVenney (m. July 29, 2006, Columbia, MO)" },
      { label: "Recorded role", value: "Account Manager, Von Hoffmann Corp." },
      { label: "Parents", value: "Kent Groff Collett and Constance 'Connie' Hagen" },
    ],
    openDetails: ["Schools before Von Hoffmann, and where he and Chrissy live.", "A twin story the family still tells."],
    side: 'Collett',
  },
  "gen2-gregory-groff-collett": {
    summaryLine: "Fond du Lac County",
    paragraphs: [
      "Born December 3, 1978 in Fond du Lac County, Wisconsin; twin brother of Jefferey Charles Collett and youngest of four children of Kent Groff Collett and Constance 'Connie' Hagen (brother of Jamie Marie Collett Stovall). Married Laura. Named 'Gregory (Laura) Collett' in grandfather Groff Collett's December 2021 obituary. Collett Family History Archive Ref. 43T27.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1978-12-03 · Fond du Lac County, Wisconsin" },
      { label: "Spouse", value: "Laura" },
      { label: "Parents", value: "Kent Groff Collett and Constance 'Connie' Hagen" },
    ],
    openDetails: ["Work, schools, and where he and Laura live.", "A memory from Fond du Lac or from being the youngest of the four."],
    side: 'Collett',
  },
  "gen3-william-fletcher-stovall-sr": {
    summaryLine: "Founder & President, TransChemical, Inc · Greenville",
    paragraphs: [
      "Born September 26, 1932 in Mississippi (family home in Greenville, Washington County, MS). Founded TransChemical, Inc. in St. Louis in 1974 (which became a permitted distilled spirits plant in 1985). Resides in Chesterfield, Missouri (also past address in Fort Myers, FL). Confirmed as son of John Askew Stovall Sr. and Willie O. Fletcher via obituaries of his mother (2002) and brothers John A. Stovall Jr.",
      "(1999) and Peter Stovall (2008).",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1932-09-26 · Greenville, Washington County, Mississippi" },
      { label: "Spouse", value: "Corinne Maxwell Stovall" },
      { label: "Recorded role", value: "Founder & President, TransChemical, Inc. (est. 1974); President & Director, Transit Terminal, Inc." },
      { label: "Parents", value: "John Askew Stovall Sr. and Willie O. Fletcher" },
    ],
    openDetails: ["Schools in Greenville and the years before TransChemical was founded in 1974.", "A photograph from Fort Myers or Chesterfield."],
    side: 'Stovall',
  },
  "gen3-corinne-stovall": {
    summaryLine: "Detroit",
    paragraphs: [
      "Born June 29, 1938 in Detroit, Michigan, daughter of Joseph Vincent Maxwell and Margaret Mary Maxwell; maiden name Maxwell confirmed by grandson Fletcher Stovall (Dec 22, 2026) and her official obituary. Graduated from Lamar High School in Houston, Texas (Class of 1956) and attended Texas Tech. Worked at Tenneco Oil in Houston, where she met William Fletcher Stovall Sr.; they married in 1962.",
      "Resided in Chesterfield, Missouri and spent winters in Fort Myers, Lee County, Florida starting in 2008. Passed away Friday, September 22, 2023 at age 85 (memorial service held September 30, 2023 at Pathfinder Church, Ellisville, MO). Survived by husband William Fletcher Stovall Sr., children Marilyn Stovall (Jim) FitzGerald and William Fletcher (Jamie) Stovall Jr., grandchildren W.",
      "Fletcher III, Dylan Stovall, Wilson FitzGerald, and Teagan FitzGerald, and sister Marilyn (Jim) Klein; predeceased by parents and brother Robert Maxwell.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1938-06-29 · Detroit, Wayne County, Michigan" },
      { label: "Death", value: "2023-09-22 · Chesterfield / Ballwin, St. Louis County, Missouri" },
      { label: "Spouse", value: "William Fletcher Stovall Sr." },
      { label: "Parents", value: "Joseph Vincent Maxwell and Margaret Mary Maxwell" },
    ],
    openDetails: ["A wedding date more precise than 1962, if a record is at hand.", "A Houston or Texas Tech memory from the family."],
    side: 'Stovall',
  },
  "gen3-kent-groff-collett": {
    summaryLine: "Manufacturer's Representative · Appleton",
    paragraphs: [
      "Born November 13, 1952 in Appleton, Wisconsin, son of Groff Collett and Lila Grace Wiggin. Attended Bucknell University in Pennsylvania and earned a marketing degree from the University of Wisconsin. Married Constance Hagen on January 22, 1972 at the Moravian Church in Wisconsin Rapids (four children: Jamie, Roberta, and twins Jefferey and Gregory; later divorced). Moved to St. Louis, Missouri.",
      "Collett Family History Archive Ref. 43S121.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1952-11-13 · Appleton, Outagamie County, Wisconsin" },
      { label: "Spouse", value: "Constance Hagen (m. 1972, div.)" },
      { label: "Recorded role", value: "Manufacturer's Representative (St. Louis, MO)" },
      { label: "Parents", value: "Groff Collett and Lila Grace Wiggin" },
    ],
    openDetails: ["The years in St. Louis and the companies he represented.", "A memory of the 1972 wedding in Wisconsin Rapids."],
    side: 'Collett',
  },
  "gen3-constance-hagen": {
    summaryLine: "Wisconsin (probable)",
    paragraphs: [
      "Married Kent Groff Collett on January 22, 1972 at the Moravian Church in Wisconsin Rapids, Wisconsin. Mother of Jamie Marie, Roberta Ann, Jefferey Charles, and Gregory Groff Collett. Later divorced and married Bob Worden (lived in Oakville, MO and Custer, WI).",
    ],
    lifeHighlights: [
      { label: "Birth", value: "Living / Unknown · Wisconsin (probable)" },
      { label: "Spouse", value: "Kent Groff Collett (m. 1972, div.); later Bob Worden" },
    ],
    openDetails: ["Her parents’ names, which are not yet in the compilation.", "A birth date, and the Wisconsin town the family considers home."],
    side: 'Collett',
  },
  "gen3-nancy-ann-stovall": {
    summaryLine: "Greenville",
    paragraphs: [
      "Born 1926 in Greenville, Mississippi; eldest child of Sheriff John Askew Stovall Sr. and Willie O. Fletcher and sister of William Fletcher Stovall Sr. Married into the Catledge family; died in 1979. Confirmed as predeceased daughter/sister ('Nancey Anne Catledge' / 'Nancy Anne Catledge') in the obituaries of her mother Willie Fletcher Stovall (2002) and brother Peter Stovall (2008).",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1926 · Greenville, Washington County, Mississippi" },
      { label: "Death", value: "1979" },
      { label: "Parents", value: "John Askew Stovall Sr. and Willie O. Fletcher" },
    ],
    openDetails: ["Her husband’s full name and the Catledge children’s names.", "A death place, which the obituaries do not spell out here."],
    side: 'Stovall',
  },
  "gen3-john-askew-stovall-jr": {
    summaryLine: "U.S. Marine Corps Veteran · Greenville",
    paragraphs: [
      "Born December 20, 1927 in Greenville, Mississippi; eldest brother of William Fletcher Stovall Sr., son of Sheriff John Askew Stovall Sr. and Willie O. Fletcher. Served in the U.S. Marine Corps; graduated from the University of Mississippi and University of Southern Mississippi.",
      "Ordained Southern Baptist minister in the 1950s; taught at Auburn University and Arkansas Polytechnic College (1956–1969) and at Wright and Longwood Elementary schools (1970–1989). Died unexpectedly of heart failure on February 13, 1999 in Destin, Florida shortly after his daily swim at Henderson Beach State Park.",
      "Survived by wife Mary Ellen Griffin Stovall and children Millie Johnecheck, Olivia Boggs, Esther Crumpton, and Roy Stovall.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1927-12-20 · Greenville, Washington County, Mississippi" },
      { label: "Death", value: "1999-02-13 · Destin, Okaloosa County, Florida" },
      { label: "Spouse", value: "Mary Ellen Griffin Stovall" },
      { label: "Recorded role", value: "U.S. Marine Corps Veteran; Ordained Southern Baptist Minister; Educator (Auburn University, Arkansas Polytechnic College, Okaloosa County Schools)" },
      { label: "Parents", value: "John Askew Stovall Sr. and Willie O. Fletcher" },
    ],
    openDetails: ["A photograph from Destin, Auburn, or the Marine Corps years.", "Memories from Millie, Olivia, Esther, or Roy."],
    side: 'Stovall',
  },
  "gen3-peter-simpson-stovall-1938": {
    summaryLine: "Pharmacist & Owner, Stovall Pharmacy · Greenville",
    paragraphs: [
      "Born January 24, 1938 in Greenville, Mississippi; brother of William Fletcher Stovall Sr. and named for his grandfather, Mississippi State Treasurer Peter Simpson Stovall. Graduated from Auburn University with a degree in pharmacy; U.S. Army veteran. Married Merle Ann Cole on October 23, 1964 in Opelika, Alabama. Owned Stovall Pharmacy in Mountain Home, Arkansas and later worked at Wal-Mart Pharmacy in Flippin.",
      "Died November 21, 2008 at St. John's Regional Health Center in Springfield, Missouri (buried Mulberry Cemetery, Mulberry, AR). Survived by wife Merle Ann Stovall and children Peter, CW4 Cole, Lee, and Dallas Stovall.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1938-01-24 · Greenville, Washington County, Mississippi" },
      { label: "Death", value: "2008-11-21 · Springfield, Missouri (resident of Mountain Home, Arkansas; buried Mulberry Cemetery)" },
      { label: "Spouse", value: "Merle Ann Cole (m. Oct 23, 1964, Opelika, AL; 1943–2026)" },
      { label: "Recorded role", value: "Pharmacist & Owner, Stovall Pharmacy (Mountain Home, AR); U.S. Army Veteran" },
      { label: "Parents", value: "John Askew Stovall Sr. and Willie O. Fletcher" },
    ],
    openDetails: ["Stories from Stovall Pharmacy in Mountain Home.", "A note on Merle Ann Cole Stovall, recorded as 1943–2026."],
    side: 'Stovall',
  },
  "gen3-christine-green": {
    summaryLine: "Founder & Director, Troy Save-A-Life · Greenville",
    paragraphs: [
      "Born February 11, 1940 in Greenville, Mississippi; youngest sibling of William Fletcher Stovall Sr., daughter of Sheriff John Askew Stovall Sr. and Willie O. Fletcher. Attended Auburn University. Married Bob Green (who preceded her in death). Founder and guiding force for 25 years of Troy Save-A-Life and pianist/Sunday School teacher at Old Lebanon Church in Troy, Alabama.",
      "Died January 17, 2011 in Troy, Alabama at age 70 (buried Old Lebanon Cemetery). Survived by sons Mark and Michael Green and brother Fletcher (Corinne) Stovall.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1940-02-11 · Greenville, Washington County, Mississippi" },
      { label: "Death", value: "2011-01-17 · Troy, Pike County, Alabama (buried Old Lebanon Cemetery)" },
      { label: "Spouse", value: "Bob Green" },
      { label: "Recorded role", value: "Founder & Director, Troy Save-A-Life (25 years)" },
      { label: "Parents", value: "John Askew Stovall Sr. and Willie O. Fletcher" },
    ],
    openDetails: ["How Troy Save-A-Life began.", "A memory from Mark or Michael, or from Old Lebanon Church."],
    side: 'Stovall',
  },
  "gen3-robert-maxwell": {
    summaryLine: "Michigan",
    paragraphs: [
      "Brother of Corinne M. Stovall (née Maxwell) and Marilyn Maxwell Klein; son of Joseph Vincent Maxwell and Margaret Mary Maxwell; great-uncle of Fletcher Stovall. Predeceased his sister Corinne ('She was preceded in death by her brother, Robert Maxwell and her parents', Sep 22, 2023). Exact birth and death dates await further vital-record verification.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1934 · Michigan" },
      { label: "Death", value: "before 2023-09-22" },
      { label: "Parents", value: "Joseph Vincent Maxwell and Margaret Mary Maxwell" },
    ],
    openDetails: ["An exact birth day and a death date. The obituary only says he died before Corinne.", "A spouse, children, or a photograph, if the family has them."],
    side: 'Stovall',
  },
  "gen3-marilyn-maxwell-klein": {
    summaryLine: "Michigan",
    paragraphs: [
      "Sister of Corinne M. Stovall (née Maxwell) and Robert Maxwell; daughter of Joseph Vincent Maxwell and Margaret Mary Maxwell; great-aunt of Fletcher Stovall. Married to Jim Klein; survived her sister Corinne in September 2023 ('her dear sister, Marilyn (Jim) Klein').",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1937 · Michigan" },
      { label: "Spouse", value: "Jim Klein" },
      { label: "Parents", value: "Joseph Vincent Maxwell and Margaret Mary Maxwell" },
    ],
    openDetails: ["A birth day, and where she and Jim Klein have lived.", "A memory of the Maxwell household in Detroit or Houston."],
    side: 'Stovall',
  },
  "gen3-tama-louise-collett": {
    summaryLine: "Staff Accountant, Pilgrim Healthcare · Boston",
    paragraphs: [
      "Born October 14, 1948 in Boston, Massachusetts; eldest child of Groff Collett and Lila Grace Wiggin and sister of Kent Groff Collett. Attended Rockford College in Illinois. Married MIT graduate student and computer scientist Prof. Oliver Udemmadu Ogbonnia Mobisson (b. Apr 23, 1943, Awo-Idemili, Orlu, Nigeria) on October 4, 1969 in Cambridge, MA.",
      "Lived in Nigeria from 1985 to 1991 before returning to Wisconsin Rapids and Boston. Mother of Geoffrey, Kathrine, Laura, and Grammy-nominated recording artist Jidenna Theodore Mobisson (b. May 4, 1985). Collett Family History Archive Ref. 43S119.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1948-10-14 · Boston, Suffolk County, Massachusetts" },
      { label: "Spouse", value: "Prof. Oliver Udemmadu Ogbonnia Mobisson (m. Oct 4, 1969, Cambridge, MA; d. before Dec 2021)" },
      { label: "Recorded role", value: "Staff Accountant, Pilgrim Healthcare" },
      { label: "Parents", value: "Groff Collett and Lila Grace Wiggin" },
    ],
    openDetails: ["Years at Pilgrim Healthcare and the Boston address the family wants kept.", "A story about the years in Nigeria, 1985–1991."],
    side: 'Collett',
  },
  "gen3-chrisanne-collett": {
    summaryLine: "Appleton",
    paragraphs: [
      "Born December 24, 1949 in Appleton, Outagamie County, Wisconsin; second child of Groff Collett and Lila Grace Wiggin and sister of Kent Groff Collett. Married (1) Douglas Harold Freund on June 30, 1979 in Wisconsin Rapids, WI (daughters Kori Elise and Kristin Ashley Freund; later divorced), and (2) Jeffrey Mark Waldo on July 24, 1997 (stepchildren Michael Lee and Elizabeth Ann Waldo).",
      "Named 'Chrisanne (Jeffrey) Waldo' in Groff Collett's December 2021 obituary. Collett Family History Archive Ref. 43S120.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1949-12-24 · Appleton, Outagamie County, Wisconsin" },
      { label: "Spouse", value: "Douglas Harold Freund (m. June 30, 1979, div.); Jeffrey Mark Waldo (m. July 24, 1997)" },
      { label: "Parents", value: "Groff Collett and Lila Grace Wiggin" },
    ],
    openDetails: ["Where she and Jeffrey Waldo live, and schools or work.", "A memory of Kori, Kristin, or Wisconsin Rapids."],
    side: 'Collett',
  },
  "gen3-leslie-wiggin-collett": {
    summaryLine: "Wisconsin Rapids",
    paragraphs: [
      "Born August 17, 1961 in Wisconsin Rapids, Wood County, Wisconsin; youngest child of Groff Collett and Lila Grace Wiggin and sister of Kent Groff Collett. Earned a degree in mathematics from the University of Wisconsin–Platteville. Married Stephen John Moss (b. Mar 23, 1961, WI) on October 1, 1988 in Wisconsin Rapids, WI; resided in De Pere, Wisconsin as of 2021.",
      "Children: Alexander Stephen, Laura Kathrine, and Samuel Patrick Moss. Collett Family History Archive Ref. 43S122.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1961-08-17 · Wisconsin Rapids, Wood County, Wisconsin" },
      { label: "Spouse", value: "Stephen John Moss (m. Oct 1, 1988, Wisconsin Rapids, WI)" },
      { label: "Parents", value: "Groff Collett and Lila Grace Wiggin" },
    ],
    openDetails: ["Work after the mathematics degree, if the family wants it recorded.", "A De Pere or Platteville story."],
    side: 'Collett',
  },
  "gen4-john-askew-stovall-sr": {
    summaryLine: "Sheriff and Tax Collector of Washington County, Mississippi · Greenville",
    paragraphs: [
      "Born Feb 14, 1902 in Greenville, MS, son of Peter Simpson Stovall and Annie Read Askew. Attended the University of Mississippi (Class of 1924, Sigma Alpha Epsilon, Mississippi Gamma chapter). Served as Sheriff and Tax Collector of Washington County, Mississippi in the mid-1940s. Died May 1957.",
      "FamilySearch records additionally document his occupation as funeral director, WWII draft registration on 16 Feb 1942, 1910–1950 Mississippi residences, and his parents' marriage on 1 Nov 1888 in Longtown, Panola County, MS.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1902-02-14 · Greenville, Washington County, Mississippi" },
      { label: "Death", value: "1957-05 · Mississippi / Missouri (SSN issued MO; family in Washington Co., MS)" },
      { label: "Spouse", value: "Willie O. Fletcher" },
      { label: "Recorded role", value: "Sheriff and Tax Collector of Washington County, Mississippi; Funeral Director" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["Whether the funeral-home years and the sheriff’s years overlapped, and where.", "A photograph from Ole Miss or Greenville."],
    side: 'Stovall',
  },
  "gen4-willie-o-fletcher": {
    summaryLine: "Washington County",
    paragraphs: [
      "Origin of the 'Fletcher' middle name carried by three generations of William Fletcher Stovalls. Verified via FamilySearch (G6Q7-P2R) as Willie Fletcher, born 26 Sep 1906 in Washington County, MS, daughter of William Fletcher (1867–1933) and Nancy E. Floyd (1886–1966, previously known as 'Mrs. N. E. Fletcher of Cleveland, MS'). Served as Executor of her mother's estate in Mississippi Supreme Court case Fletcher v.",
      "Nemitz, 186 So. 2d 232 (Miss. 1966). FamilySearch records death 27 Jul 2002 in Stoneville, MS (Troy Messenger obituary notes 31 Jul 2002 in Troy, AL); buried Aug 3, 2002 in Stoneville-Leland Cemetery, Stoneville, Washington County, MS.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1906-09-26 · Washington County, Mississippi" },
      { label: "Death", value: "2002-07-27 · Stoneville, Washington County, Mississippi (obituary in Troy, Pike County, AL notes 31 Jul 2002)" },
      { label: "Spouse", value: "John Askew Stovall Sr." },
      { label: "Parents", value: "William Fletcher and Nancy E. Floyd" },
    ],
    openDetails: ["Schools in Washington County, and the years after John died in 1957.", "A Stoneville or Cleveland memory."],
    side: 'Collett',
  },
  "gen4-joseph-vincent-maxwell": {
    summaryLine: "Freight Solicitor · Madison",
    paragraphs: [
      "Father of Corinne M. Stovall (née Maxwell), Marilyn Maxwell Klein, and Robert Maxwell; husband of Margaret Mary Maxwell. Confirmed in Corinne M. Stovall's September 22, 2023 obituary ('She was born in Detroit, Michigan, a daughter of Joseph Vincent and Margaret Mary Maxwell.. She was preceded in death by her brother, Robert Maxwell and her parents').",
      "Family lived in Detroit, Michigan in 1938 and moved to Houston, Texas by the mid-1950s (Corinne graduated from Lamar High School in Houston in 1956). Research lead (not yet linked): contemporary 1948–1959 Houston records show a Joseph V. Maxwell who transferred from St.",
      "Louis to Houston as Assistant Freight Traffic Manager for the Chicago, Burlington & Quincy Railroad, and FamilySearch lists a Joseph Vincent Maxwell (1903–1997) pending census/vital corroboration. VERIFIED via FamilySearch (LTQK-9PY, 8 sources) & 1940 US Census: Born 6 June 1903 in Madison, Jefferson County, Indiana to Samuel Thomas Maxwell and Sarah Nelson 'Nellie' Chapman; died 21 June 1997 in Chesterfield, St.",
      "Louis County, Missouri. Married Margaret Mary on 23 July 1932 in Detroit, MI. Enumerated in the 1940 US Census at Detroit Ward 22, Wayne Co., MI (ED 84-1555C, Household 123) with wife Margaret and children Robert, Marilyn, and Corinne. Registered for WWII Draft on 15 Feb 1942 in Bel-Nor, St. Louis, MO as a freight solicitor; resided in Houston, Harris County, TX by 7 April 1950.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1903-06-06 · Madison, Jefferson County, Indiana" },
      { label: "Death", value: "1997-06-21 · Chesterfield, St. Louis County, Missouri" },
      { label: "Spouse", value: "Margaret Mary Maxwell (m. 23 Jul 1932, Detroit, Michigan)" },
      { label: "Recorded role", value: "Freight Solicitor (railroad / freight transportation)" },
      { label: "Parents", value: "Samuel Thomas Maxwell and Sarah Nelson 'Nellie' Chapman" },
    ],
    openDetails: ["Which railroad he solicited freight for, if a family paper names it.", "A Houston or Bel-Nor address story."],
    side: 'Stovall',
  },
  "gen4-margaret-mary-maxwell": {
    summaryLine: "St. Thomas",
    paragraphs: [
      "Mother of Corinne M. Stovall (née Maxwell), Marilyn Maxwell Klein, and Robert Maxwell; wife of Joseph Vincent Maxwell. Confirmed in Corinne M. Stovall's September 22, 2023 obituary ('She was born in Detroit, Michigan, a daughter of Joseph Vincent and Margaret Mary Maxwell.. She was preceded in death by her brother, Robert Maxwell and her parents').",
      "Maiden name and exact birth/death dates await further census or vital-record verification. VERIFIED via FamilySearch (G7BX-P9G, 5 sources) & 1940 US Census: Born 3 September 1911 in St. Thomas, Elgin County, Ontario, Canada; died 7 March 2000 in Indiana; buried Benham Church Cemetery, Benham, Ripley County, Indiana. Married Joseph Vincent Maxwell on 23 July 1932 in Detroit, MI.",
      "Note: FamilySearch requires primary verification of her maiden name; unverified parents are intentionally omitted. Open primary-archive target (Dec 23, 2026): Maiden surname awaits direct lookup of her 23 July 1932 Detroit (Wayne County) marriage certificate or 3 September 1911 St. Thomas, Ontario birth registration.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1911-09-03 · St. Thomas, Elgin County, Ontario, Canada" },
      { label: "Death", value: "2000-03-07 · Indiana (buried Benham Church Cemetery, Benham, Ripley County, Indiana)" },
      { label: "Spouse", value: "Joseph Vincent Maxwell (m. 23 Jul 1932, Detroit, Michigan)" },
    ],
    openDetails: ["Her maiden surname, still open on the 23 July 1932 Detroit marriage record or the 1911 St. Thomas birth registration.", "A photograph, and the Indiana years after Joseph’s death."],
    side: 'Stovall',
  },
  "gen4-groff-collett": {
    summaryLine: "Vice President, Consolidated Papers, Inc · Atchison",
    paragraphs: [
      "Born May 8, 1923 in Atchison, Kansas; grew up in Detroit, MI and St. Joseph, MO (Central High School). Earned his mathematics degree at Kenyon College and an MS in Business & Engineering Administration from MIT (1949), interrupting college to serve in the US Navy during WWII (1944–1946). Married Lila Grace Wiggin for 75 years. Retired in 1988 as VP at Consolidated Papers, Inc.",
      "An avid family genealogist, Groff personally documented and contributed this American branch to the Collett Family History Archive (Ref. 43R204). Fun family connection: his daughter Tama Mobisson is the mother of Grammy-nominated recording artist Jidenna Mobisson (first cousin to Jamie Collett Stovall).",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1923-05-08 · Atchison, Atchison County, Kansas" },
      { label: "Death", value: "2021-12-28 · De Pere, Brown County, Wisconsin" },
      { label: "Spouse", value: "Lila Grace Wiggin (m. June 29, 1946, Oak Park, IL)" },
      { label: "Recorded role", value: "Vice President, Consolidated Papers, Inc. (Wisconsin Rapids, WI; retired 1988); US Navy Electronic Technician (1944–1946); 1990 Citizen of the Year, Wisconsin Rapids Area Chamber of Commerce" },
      { label: "Parents", value: "Lt. Col. William Barrow Collett Jr. and Vera Frances Groff" },
    ],
    openDetails: ["The Navy duty stations, if a family record names them.", "A Wisconsin Rapids story from after he retired in 1988."],
    side: 'Collett',
  },
  "gen4-lila-grace-wiggin": {
    summaryLine: "Pittsburgh",
    paragraphs: [
      "Born April 6, 1923 in Pittsburgh, Pennsylvania, daughter of Parker Elloit Wiggin (b. Ellsworth, KS) and Gladys Florence Wegele (b. Pittsburgh, PA). Attended Denison University in Granville, Ohio, where she met Groff Collett in 1942. Married Groff on June 29, 1946 in Oak Park, Illinois; they shared 75 years of marriage. Survived Groff in December 2021.",
      "Daughter of Parker Elliot Wiggin (born Ellsworth, KS) and Gladys Florence Wegele (born Pittsburgh, Allegheny Co., PA).",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1923-04-06 · Pittsburgh, Allegheny County, Pennsylvania" },
      { label: "Spouse", value: "Groff Collett (m. June 29, 1946, Oak Park, IL)" },
      { label: "Parents", value: "Parker Elliot Wiggin and Gladys Florence Wegele" },
    ],
    openDetails: ["Whether she is still living, and the city she calls home.", "A Denison or Oak Park memory from 1942–1946."],
    side: 'Collett',
  },
  "gen4-lee-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1888 · Mississippi" },
      { label: "Death", value: "1935" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-bess-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1891 · Mississippi" },
      { label: "Death", value: "1980" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-annie-christine-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1894 · Mississippi" },
      { label: "Death", value: "1917" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-lillian-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1896 · Mississippi" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-ernest-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1899 · Mississippi" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-russell-harris-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1900 · Mississippi" },
      { label: "Death", value: "1936" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-louise-askew-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1901 · Mississippi" },
      { label: "Death", value: "1910" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-peter-simpson-stovall-1903": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1903 · Mississippi" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-mabel-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1904 · Mississippi" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-william-tatum-stovall-1905": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1905 · Mississippi" },
      { label: "Death", value: "1988" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-mary-read-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1907 · Mississippi" },
      { label: "Death", value: "1998" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-joseph-pendleton-stovall-1908": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1908 · Mississippi" },
      { label: "Death", value: "1954" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-clement-ewing-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1912 · Mississippi" },
      { label: "Death", value: "1993" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-annie-louise-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1913 · Mississippi" },
      { label: "Death", value: "2001" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-gladys-lurlyne-stovall": {
    summaryLine: "Mississippi",
    paragraphs: [
      "One of the 16 children of Mississippi State Treasurer Peter Simpson Stovall (1863–1922) and Anna Read Askew (1871–1958); sibling of Sheriff John Askew Stovall Sr.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "Mississippi" },
      { label: "Parents", value: "Peter Simpson Stovall and Anna" },
    ],
    openDetails: ["A photograph and a memory the family wants kept with this profile.", "School, work, or the name of a spouse or child if the compilation does not yet have them."],
    side: 'Stovall',
  },
  "gen4-nancy-fletcher": {
    summaryLine: "Mississippi",
    paragraphs: [
      "Sister of Willie Fletcher Stovall; daughter of William Fletcher and Nancy E. Floyd.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1904 · Mississippi" },
      { label: "Death", value: "1982" },
      { label: "Parents", value: "William Fletcher and Nancy E. Floyd" },
    ],
    openDetails: ["A spouse, children, and a death place. Only the years 1904–1982 are in the compilation.", "A Cleveland or Washington County photograph."],
    side: 'Stovall',
  },
  "gen4-john-floyd-fletcher": {
    summaryLine: "Mississippi",
    paragraphs: [
      "Brother of Willie Fletcher Stovall; son of William Fletcher and Nancy E. Floyd.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1908 · Mississippi" },
      { label: "Death", value: "1965" },
      { label: "Parents", value: "William Fletcher and Nancy E. Floyd" },
    ],
    openDetails: ["A spouse, children, and a death place. Only the years 1908–1965 are in the compilation.", "A memory that distinguishes him from his father, John Frederick Floyd’s line."],
    side: 'Stovall',
  },
  "gen4-william-barrow-collett-iii": {
    summaryLine: "Atchison",
    paragraphs: [
      "Older brother of Groff Collett; born 7 Aug 1921 in Atchison, KS and died 13 Jan 1952 in Detroit, MI at age 30.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1921-08-07 · Atchison, Atchison County, Kansas" },
      { label: "Death", value: "1952-01-13 · Detroit, Wayne County, Michigan" },
      { label: "Parents", value: "Lt. Col. William Barrow Collett Jr. and Vera Frances Groff" },
    ],
    openDetails: ["What he was doing in Detroit, and whether he married or had children.", "A photograph. He died at 30, and the compilation is brief."],
    side: 'Collett',
  },
  "gen4-catherine-ann-collett": {
    summaryLine: "Nursery School Educator · Atchison",
    paragraphs: [
      "Born November 15, 1924 in Atchison, Kansas; sister of Groff Collett and William Barrow Collett III, daughter of Lt. Col. William Barrow Collett Jr. and Vera Frances Groff. Graduated from Central High School in St. Joseph, MO (1942) and earned a degree in Nursery School Education from Boston University (1950); taught in Oak Park, Chicago (Girls' Latin School), and Elgin, IL.",
      "Married Robert ('Bob') Louis Buck (1921–2009) on May 10, 1952 in Chicago; moved to Barrington, IL in 1965. Survived brother Groff Collett in December 2021. Collett Family History Archive Ref. 43R205.",
    ],
    lifeHighlights: [
      { label: "Birth", value: "1924-11-15 · Atchison, Atchison County, Kansas" },
      { label: "Spouse", value: "Robert 'Bob' Louis Buck (m. May 10, 1952, Chicago, IL; 1921–2009)" },
      { label: "Recorded role", value: "Nursery School Educator" },
      { label: "Parents", value: "Lt. Col. William Barrow Collett Jr. and Vera Frances Groff" },
    ],
    openDetails: ["The years in Barrington, and the names of children if the family wants them here.", "A Boston University or Girls’ Latin School story."],
    side: 'Collett',
  },
}

export const BIOGRAPHY_IDS = Object.keys(biographies)

export function biographyFor(id: string): Biography | undefined {
  return biographies[id]
}

export function biographySide(person: Pick<Person, 'line'>): 'Stovall' | 'Collett' {
  return person.line.startsWith('maternal') ? 'Collett' : 'Stovall'
}
