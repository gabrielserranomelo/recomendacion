/* Recomendación · 10th · "What can a source actually prove?"  (English)
   Sources adapted and translated from the II·6 dossier cards (Comisión de la Verdad 2022; CNMH 2014, 2015).
   Readings written for this activity; facts checked against those reports and the laws they name. */
(function () {
  const RULE = "Your grade depends on your justification and on your answers to follow-up questions when you present (after 20 January).";

  const UI = {
    lang: "en", track: "10",
    pageTitle: "Recomendación · 10th",
    brand: "Gimnasio Fontana · Global Citizenship 10",
    kicker: "Recommendation · second period",
    title: "What can a source actually prove?",
    subtitle: "Read slowly, commit to an answer, watch new evidence change it, and get ready to defend your reasoning out loud.",
    rule: RULE,
    deadline: "Upload the PDF in Toddle by Wednesday 20 January 2027 (Día 6).",
    due: { label: "Upload your PDF in Toddle", day: "Wed 20 Jan", left: (n) => n > 1 ? "in " + n + " days" : n === 1 ? "tomorrow" : n === 0 ? "today" : "past the deadline", after: "Presentations after 20 Jan" },
    tl: { today: "today", due: "PDF due", months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] },
    stats: { steps: "Steps done", words: "Words you wrote", locks: "Answers locked" },
    next: { go: "Go", pre: "Next:", lock: "Next: lock your answer", fill: "Next: finish this step", pdf: "Next: download your PDF", done: "PDF ready to upload" },
    trackNote: "Time spent reading and writing on this page is recorded for your teacher.",
    readMin: (m) => m + " min read",
    signin: { h: "Sign in", sec: "Section", doc: "Document number", go: "Enter", offline: "Continue without signing in",
      bad: "We could not find you for this recommendation. Check your section and document number. If it is still wrong, tell your teacher.",
      net: "Could not reach the server. You can continue without signing in: your work is saved in this browser, and you can still download the PDF, but your teacher will not see your progress.",
      notready: "This page is not open yet. Try again later.", name: "Your full name", start: "Start", local: "Your work is saved in this browser, on this device. Use the same device and browser until you download your PDF.", hOff: "Start here" },
    hello: (n) => "Welcome, " + n.split(" ")[0] + ".",
    noPaste: "Pasting and copying are turned off here: write it in your own words.",
    capLine: (c) => "Doing this well can raise your grade for the first two activities up to " + Number(c).toFixed(1) + ".",
    stepWord: "Step",
    lock: "Lock my answer", locked: "Locked", needMore: "Complete everything above first.",
    words: (n, m) => n + " / " + m + " words", minWords: (m) => "at least " + m + " words",
    yourFirst: "Your first answer (locked)", conf: "Keep this order", moveUp: "Move up", moveDown: "Move down",
    saved: "Saved", saving: "Saving…", offlineBadge: "Saved in this browser only",
    pdf: { btn: "Download my PDF", busy: "Building PDF…", done: "Your PDF is ready. Upload it in Toddle under “Recomendación”.",
      file: "Recomendacion_10", footer: RULE, name: "Name", section: "Section", date: "Date", locked: "locked", firstAnswer: "First answer (before the reveal)",
      time: (a, r) => "Active time on the page: " + a + " min · of which reading: " + r + " min" },
    finish: { h: "Done. One last look.", p: "Read your answers again. In the oral defence you will be asked about them, and the PDF is what you will have in front of you.",
      tick: "I understand that my grade depends on my justification and on my answers to follow-up questions when I present." },
  };

  const REGIONS = [
    { v: "montes", l: "Montes de María" }, { v: "putumayo", l: "Putumayo" },
    { v: "arauca", l: "Arauca and Norte de Santander" }, { v: "cauca", l: "Cauca and Nariño" },
    { v: "orinoquia", l: "Orinoquía" }, { v: "none", l: "I don't remember / not sure" },
  ];
  const REGION_NAME = { montes: "Montes de María", putumayo: "Putumayo", arauca: "Arauca and Norte de Santander", cauca: "Cauca and Nariño", orinoquia: "Orinoquía", none: "your region" };
  // studied region → the region whose case you get (never your own)
  const CASE_FOR = { montes: "putumayo", putumayo: "arauca", arauca: "cauca", cauca: "orinoquia", orinoquia: "montes", none: "arauca" };

  const CONCEPTS = [{ v: "ownership", l: "Ownership" }, { v: "use", l: "Use" }, { v: "occupation", l: "Occupation" }, { v: "control", l: "Control" }];
  const CLAIM_OPTS = [{ v: "supported", l: "Supported" }, { v: "contradicted", l: "Contradicted" }, { v: "unknown", l: "Can't tell" }];
  const CLAIM_LABEL = { supported: "Supported", contradicted: "Contradicted", unknown: "Can't tell" };
  const CONCEPT_LABEL = { ownership: "Ownership", use: "Use", occupation: "Occupation", control: "Control" };
  const READ_OPTS = [{ v: "says", l: "Says it" }, { v: "opposite", l: "Says the opposite" }, { v: "silent", l: "Doesn't say" }];
  const READ_LABEL = { says: "Says it", opposite: "Says the opposite", silent: "Doesn't say" };

  /* ------------------------------------------------------------- READINGS */
  const R_TOOLKIT = { t: "reading", id: "r-toolkit", kicker: "Reading 1", title: "Five habits of people who read sources well", paras: [
    "Historians do not start from what happened. They start from what is left: a report, a photograph, a map, a land title, a testimony recorded years later. Each of these is a <em>trace</em> of the past, made by someone, at some moment, for some reason. Reading a source well means keeping three questions apart: what does it <b>say</b>, what does it <b>show</b>, and what can it <b>prove</b>? Most mistakes in history happen when those three questions blur into one.",
    "## 1 · Ask who is speaking",
    "A source almost always contains more than one voice. The Truth Commission’s pages on Orito, for example, include the memory of a colonist, an accusation made by an oil company, and the Commission’s own judgement about that accusation. When a report writes “the company accused the colonists of being dangerous”, it is telling you that an accusation <em>existed</em>, not that it was true. <mark>Reporting a claim is not agreeing with it.</mark> Before you use a sentence, ask: whose claim is this, the author’s, or someone the author is quoting?",
    "## 2 · Know the scale of your evidence",
    "A number is only as useful as what it measures. If hydrocarbons rose from 3% to 25% of Colombia’s export earnings, that is a fact about the whole country. It does not tell you how much money stayed in Arauca, who got the jobs, or whether a family in Arauquita lived better. A national figure cannot settle a local question, and one testimony cannot settle a national one. <mark>Match the size of your claim to the size of your evidence.</mark>",
    "## 3 · Silence is not evidence",
    "When a source says nothing about something, you have learned nothing about it. A report on land purchases that does not mention violence has not proved that there was no violence; it may simply have been written for another purpose. The honest answer in that situation is “this source can’t tell me”, followed by the next question: what other source could?",
    "## 4 · Biased sources are still useful",
    "Every source has a perspective. A company’s press release, a victim’s testimony and a government decree all want something. That does not make them useless; it tells you what they are good for. A decree is excellent evidence of what the State <em>ordered</em>, and weak evidence of what actually happened on the ground. A testimony is strong evidence of how a person experienced events, and weaker evidence of exact numbers or dates. The question is never “is this source biased?” but <mark>“what is this source good evidence of?”</mark>",
    "## 5 · Captions, dates and places are part of the source",
    "A photograph without a date or a place is a picture, not evidence. The same is true of a quotation without an author or a page. When you cannot trace where something comes from, you cannot check it, and your reader cannot trust it. Notice also when a source has been adapted or translated, as every source on this page has been: you are reading a version, which is fine as long as you say so.",
    "## Putting the habits together",
    "Strong historical writing often sounds <em>less</em> certain than weak writing, and that is its strength. Compare “Texaco stole the colonists’ land” with “According to one colonist, the Army tore down houses built near the oil fields; the Truth Commission argues that the company’s accusations helped justify the use of force.” The second sentence is longer and less dramatic, but every part of it can be defended. In the presentation after 20 January you will be asked follow-up questions, and the second kind of sentence is the kind that survives them.",
  ], cite: "Written for this activity. Examples from Comisión de la Verdad (2022) and CNMH (2015)." };

  const R_TOOLKIT_CHECK = { t: "triage", id: "rc1", fb: "LR", labels: READ_LABEL, opts: READ_OPTS,
    label: "Check your reading. For each statement: does Reading 1 <b>say it</b>, <b>say the opposite</b>, or <b>not say</b> it? Go back to the text if you need to.",
    items: [
      { id: "a", html: "If a report quotes an accusation, the report agrees with the accusation.", key: "opposite", why: "Habit 1: reporting a claim is not agreeing with it." },
      { id: "b", html: "A national figure cannot, on its own, show what happened in one department.", key: "says", why: "Habit 2: match the size of the claim to the size of the evidence." },
      { id: "c", html: "Photographs are more reliable than written testimonies.", key: "silent", why: "The reading never ranks photographs against testimonies. It says both need questions (habits 4 and 5)." },
      { id: "d", html: "If a source doesn’t mention violence, we can conclude there was none.", key: "opposite", why: "Habit 3: silence is not evidence." },
      { id: "e", html: "Historians should only use sources written by neutral people.", key: "opposite", why: "Habit 4: biased sources are still useful; ask what they are good evidence of." },
    ] };

  const R_LAND = { t: "reading", id: "r-land", kicker: "Reading 3", title: "Ownership, use, occupation, control: a short history of land in Colombia", paras: [
    "We say that land “belongs” to someone and rarely stop to ask what that means. In Colombian history, at least four different relationships with land have often pulled in different directions.",
    "<b>Ownership</b> is a legal relationship: who holds the title. In Colombia, property titles are recorded in a public registry (the <em>Oficinas de Registro de Instrumentos Públicos</em>), and the registry is what a judge looks at when two people claim the same plot. <b>Use</b> is about what the land is for: cattle, oil, rice, coca, a forest reserve, a town. The owner does not always decide the use, and the use can change while the owner stays the same. <b>Occupation</b> is about who is physically there: who lives on the land, works it, builds on it. Many Colombian families have occupied land for decades without a title. <b>Control</b> is about who actually decides what happens on the land, including by force: an army, an armed group, a company with private security, a powerful landowner.",
    "## Public land and the promise of a title",
    "Much of Colombia’s land history happened on <em>baldíos</em>: public land owned by the Nation. The idea, repeated in law after law, was that the State would grant (<em>adjudicar</em>) baldíos to the people who worked them. Law 200 of 1936 added that property has to be used: an owner who left land unexploited for ten years could lose it. Law 135 of 1961 created Incora, the agency in charge of agrarian reform, which bought land and handed it out to peasant families. Law 160 of 1994 limited how much baldío land one person could receive, measured in <em>Unidades Agrícolas Familiares</em> (UAF): roughly the area a family needs to live decently, which changes from region to region. Incora was replaced by Incoder in 2003, and Incoder by the Agencia Nacional de Tierras (ANT) in 2015.",
    "The 1991 Constitution added two principles: property has a social and ecological function (article 58), and the State must promote rural workers’ access to land (article 64). In 2011, Law 1448, the Victims’ Law, created a process to return land to people who had been dispossessed or forced to abandon it during the armed conflict.",
    "## Why this matters when you read a source",
    "The four relationships come apart easily. A family can occupy land for thirty years without owning it. A company can own land it does not use. An armed group can control land it neither owns nor occupies. A State agency can grant a title on paper while someone else controls the land on the ground. <mark>When a source says that land was “taken”, ask which of the four changed hands.</mark> Sometimes it is only one; sometimes all four, one after another.",
  ], cite: "Written for this activity, from Law 200 of 1936, Law 135 of 1961, Law 160 of 1994, the 1991 Constitution (arts. 58 and 64) and Law 1448 of 2011." };

  const R_DEFEND = { t: "reading", id: "r-defend", kicker: "Reading 4", title: "How to answer a question you can’t fully answer", paras: [
    "In the presentation you will be asked follow-up questions. Some of them will have no complete answer, because the evidence is incomplete. That is normal in history, and there is a skilful way to handle it.",
    "<b>Say what you know, and how you know it.</b> “The CNMH report says that 1,441 grantees received land in Orito” is stronger than “lots of people got land”. Naming the source is part of the answer.",
    "<b>Say what you don’t know.</b> “My source doesn’t say whether those grantees were the same people who had been evicted.” This is not a weakness: it shows that you understand the limits of your evidence.",
    "<b>Say what would settle it.</b> “To find out, I would compare the list of grantees with the testimonies of the evicted families.” Naming the missing evidence turns “I don’t know” into a research plan.",
    "<b>Don’t invent certainty.</b> The weakest answers are confident and unsupported. Your teacher will usually ask one more question, and an invented answer rarely survives it.",
    "<b>Concede when the other side has a point.</b> “That’s a fair objection: my claim only holds for Orito, not for all of Putumayo.” Your argument gets smaller, and stronger.",
    "## Two answers to the same question",
    "<em>Question: “How do you know the colonists were forced out, and didn’t just leave?”</em>",
    "Weak: “Because everybody knows the Army was on the company’s side.”",
    "Strong: “One colonist remembers that houses built near the oil fields were torn down by the Army, and the Truth Commission reports it. That is one testimony, so I can’t say how many families it happened to. To know, I’d need the verification commission’s list of the 1,200 colonists affected.”",
  ], cite: "Written for this activity." };

  /* ------------------------------------------------------------------ CASES */
  const CASES = {
    putumayo: {
      place: "Orito, Putumayo", sourceLabel: "Source 1",
      bg: { title: "Putumayo: oil first, then coca", paras: [
        "Putumayo lies where the Andes drop into the Amazon, on the border with Ecuador and Peru. For most of the twentieth century it was far from Bogotá in every sense: few roads, little State presence, and Indigenous peoples such as the Cofán (A’i), Siona and Inga living along its rivers.",
        "That changed in 1963, when the Texas Petroleum Company (Texaco) found oil at Orito. By 1969 a pipeline, the Oleoducto Transandino, was carrying crude over the mountains to the port of Tumaco, on the Pacific. The oil camp attracted thousands of colonists from Nariño, Cauca, Huila and other departments, looking for work or for land of their own. Orito grew from a camp into a town.",
        "Not everyone was welcome near the wells. The land around the oil fields mattered to the company and to the State, and the colonists’ houses and plots were often treated as a problem to be removed. The relationship between colonists, company, security forces and Indigenous peoples is the subject of the source you are about to read.",
        "From the 1980s a second boom arrived: coca. Putumayo became one of the departments with the most coca in Colombia, and armed groups, first the FARC and later paramilitary blocs, fought for control of the crops, the routes and the people. From 2000, Plan Colombia brought aerial fumigation. Many families who had arrived with the oil lived through all of it.",
        "<mark>Keep in mind: the source is about the early oil years, not the coca years.</mark> Don’t mix the two.",
      ] },
      img: "../assets/img/putumayo-orito.jpg", cap: "Orito (Putumayo) from the air: the town grew next to the oil.", credit: "Danjaqui · CC BY-SA 4.0 · Wikimedia Commons",
      s1: "Colonists who wanted to settle near the oil-exploitation zones were expelled by the security forces, who guaranteed oil security. One of them remembers that houses were built at night, because by day the Army arrived and tore them down with a chain. Texaco justified this attitude by accusing the colonists of being dangerous or of charging for “improvements” that did not exist; the Truth Commission says this built a stigma against the population and encouraged the use of force.",
      c1: "Comisión de la Verdad (2022), p. 58, citing Devia Acosta, Orito y la explotación petrolera. Adapted and translated.",
      claim: "“Texaco stole the colonists’ land in Orito. This source proves that the oil company, not the State, was the real owner of the territory.”",
      sub: [
        { id: "a", html: "Colonists who tried to settle near the oil fields were forced out by the security forces.", key: "supported", why: "The source says so directly." },
        { id: "b", html: "The Truth Commission confirmed that the colonists were dangerous.", key: "contradicted", why: "The Commission reports Texaco’s accusation and says it built a <em>stigma</em>. It does not confirm it." },
        { id: "c", html: "The colonists held legal title to the land they were forced out of.", key: "unknown", why: "They “wanted to settle”. That is occupation, not necessarily ownership." },
        { id: "d", html: "Texaco ended up owning the land the colonists left.", key: "unknown", why: "The source does not say what happened to the land afterwards." },
      ],
      s2: "A verification commission counted 1,200 colonists affected by the prohibitions of Texaco and the Comisaría (CNMH, 2015, p. 120). In 1968, Resolution 168 created a “special colonization area” (p. 127). Between 1980 and 1988 there were 479 land grants in Orito, and between 1980 and 2012, 1,441 grantees received 34,003 hectares (pp. 86–87). In 1971 the Southern District produced 71,436 barrels a day, 43.4% of national production (p. 144).",
      c2: "CNMH (2015), pp. 86–87, 120, 127, 144. Adapted and translated.",
      stm: [
        { id: "1", html: "Colonists built houses at night near the oil fields.", key: "occupation", why: "People settling and building on the land." },
        { id: "2", html: "Between 1980 and 2012, 1,441 grantees received 34,003 hectares in Orito.", key: "ownership", why: "Land grants are titles: the State formalises who owns what." },
        { id: "3", html: "The security forces guaranteed oil security and tore down the houses.", key: "control", why: "Who decides, by force, who may be on the land." },
        { id: "4", html: "In 1968, Resolution 168 created a “special colonization area”.", key: "ownership", alt: "control", why: "Defensible both ways: it is a legal framework for acquiring land (ownership) and a State decision about the territory’s status (control)." },
        { id: "5", html: "In 1971 the Southern District produced 43.4% of Colombia’s oil.", key: "use", why: "What the land is used for." },
      ],
    },
    arauca: {
      place: "Caño Limón, Arauca", sourceLabel: "Source 1",
      bg: { title: "Arauca: the department that oil remade", paras: [
        "Arauca lies on the border with Venezuela, in the plains of the Orinoquía. Until the 1980s it was cattle country, with small towns, Indigenous peoples such as the Hitnü (Macaguán), Sikuani and U’wa, and colonists who had arrived in waves since the 1950s, many of them fleeing La Violencia.",
        "In 1983 Occidental Petroleum (OXY), in association with the State company Ecopetrol, discovered the Caño Limón field. Two years later a pipeline of more than 700 kilometres began carrying the oil across the Andes to Coveñas, on the Caribbean. Almost overnight, Arauca became one of the country’s most important sources of export income.",
        "Oil also brought <em>regalías</em> (royalties): payments that companies make to the State for extracting a non-renewable resource, part of which goes to the producing department and municipalities. In the late 1980s and the 1990s Arauca received large sums. The Truth Commission and other studies describe how armed groups, above all the ELN, which grew strongly in the region in those years, sought a share of that money through extortion and pressure on public contracts, and how the pipeline itself was bombed hundreds of times.",
        "So the question of who “benefited” from the oil is not simple. There was national income, local royalties, new roads and services and new jobs; there were also displacement, environmental damage, corruption and violence. Different people in Arauca lived different versions of the same boom.",
        "<mark>Keep in mind: notice whether each figure in the source is about Colombia or about Arauca.</mark>",
      ] },
      img: "../assets/img/arauca-oleoducto.jpg", cap: "Map of the Caño Limón–Coveñas pipeline: Arauca’s oil travels to the Caribbean Sea.", credit: "Dr Brains · CC0 · Wikimedia Commons",
      s1: "The Caño Limón field was discovered in 1983, between Arauca and Arauquita; the first estimates spoke of 1.2 billion barrels. The Caño Limón–Coveñas pipeline began operating in 1985. According to the Truth Commission, hydrocarbons went from 3% of export earnings in 1980 to 25% in 1989. Arauca’s population grew between 1985 and 1993 by 5.8% a year on average, against 2% nationally. Many people in Arauca said that the jobs went to people from other places.",
      c1: "Comisión de la Verdad (2022), pp. 83–85. Adapted and translated.",
      claim: "“Caño Limón made Arauca rich: the oil money transformed the department and everyone who lived there benefited.”",
      sub: [
        { id: "a", html: "Hydrocarbons became far more important in Colombia’s exports during the 1980s.", key: "supported", why: "3% to 25% of export earnings, 1980–1989. Note: this is a <em>national</em> figure." },
        { id: "b", html: "Oil money reached Arauca’s budget and public services.", key: "unknown", why: "The source gives no figure for what stayed in the department." },
        { id: "c", html: "Local people got most of the new jobs.", key: "contradicted", why: "Many araucanos said the jobs went to people from elsewhere (a testimony, reported by the Commission)." },
        { id: "d", html: "Arauca’s population grew faster than the national average after 1985.", key: "supported", why: "5.8% a year against 2%." },
      ],
      s2: "Until 1982, the villages La Osa, El Vivero, El Líbano and Corralito, near the Lipa lagoon, were home to the Macaguán, Hitnü and Sikuani peoples and to colonists. When the area was designated for exploitation, Inderena (the environmental agency) revoked its protection; there were displacements and evictions, sometimes with force or intimidation. The oil was developed under an association contract: Occidental Petroleum (OXY) paid the costs of exploration and Ecopetrol had the right to 50% of the revenue.",
      c2: "Comisión de la Verdad (2022), pp. 83–84. Adapted and translated.",
      stm: [
        { id: "1", html: "The Macaguán, Hitnü and Sikuani peoples and colonists lived around the Lipa lagoon.", key: "occupation", why: "People living on the land." },
        { id: "2", html: "Inderena revoked the area’s protection when it was designated for exploitation.", key: "control", why: "A State decision about what the territory may be." },
        { id: "3", html: "Under the association contract, OXY paid the exploration costs and Ecopetrol had the right to 50% of the revenue.", key: "use", alt: "ownership", why: "Defensible both ways: a contract about <em>using</em> the resource, and about who has rights over its value." },
        { id: "4", html: "There were evictions, sometimes with force or intimidation.", key: "control", why: "Force deciding who stays." },
        { id: "5", html: "The pipeline began operating in 1985.", key: "use", why: "What the territory is used for." },
      ],
    },
    cauca: {
      place: "El Remolino, Nariño", sourceLabel: "Source 1",
      bg: { title: "Cauca and Nariño: roads, mingas and land", paras: [
        "The southwest is one of Colombia’s most diverse regions. In the mountains of Cauca live Indigenous peoples such as the Nasa and the Misak; on the Pacific coast, Afro-descendant communities; in between, peasant families of many origins. Nariño, further south, shares much of this diversity.",
        "In 1971 the Nasa and other peoples founded the Regional Indigenous Council of Cauca (CRIC) in Toribío. One of its first demands was the recovery of land. Many haciendas stood on territory that Indigenous communities considered theirs, and Indigenous families often worked on them as <em>terrajeros</em>, paying with unpaid labour for the right to farm a small plot. From the 1970s, communities occupied haciendas to press their claims, and some of those occupations were met with violence.",
        "The Pan-American Highway crosses both departments and connects Colombia with Ecuador. Because it is the main road south, closing it is one of the strongest forms of pressure available to communities: when it is blocked, trade stops. The <em>minga</em>, a traditional form of collective work, became the name for these large mobilisations.",
        "From the late 1990s, and above all in the 2000s, coca spread through Nariño and Cauca, followed by armed groups, military operations and eradication campaigns, including aerial fumigation with glyphosate. For many communities, protest was about land, and also about the right not to be displaced, confined or fumigated.",
        "<mark>Keep in mind: the source mentions two places and two kinds of evidence. Check which one each claim is about.</mark>",
      ] },
      img: "../assets/img/cauca-minga.jpg", cap: "A minga in Cauca, led mostly by Nasa community members. Closing a road is a way of applying pressure.", credit: "Yor edinson · CC BY-SA 4.0 · Wikimedia Commons",
      s1: "In May 2006, about 5,000 people set out to close the Pan-American highway at El Remolino (Nariño), a decision taken at the National Summit of Organisations. Before that there were two serious events: the mass displacement of 1,455 Afro-descendant people and the confinement of the communities of the lower cordillera, because of fighting between the Army and the FARC-EP in April 2006; and a crisis caused by crop eradication, with aerial glyphosate fumigation and manual eradication.",
      c1: "Comisión de la Verdad (2022), p. 142, citing Cinep and ACNUDH. Adapted and translated.",
      claim: "“This photo shows what happened at El Remolino in 2006: the whole peasantry of Nariño united against the government and won.”",
      sub: [
        { id: "a", html: "The photo shows the 2006 road closure at El Remolino.", key: "contradicted", why: "The caption says it is a minga in <em>Cauca</em>, led by Nasa community members. El Remolino is in Nariño, and the photo has no date." },
        { id: "b", html: "About 5,000 people set out to close the highway in May 2006.", key: "supported", why: "Stated in the text." },
        { id: "c", html: "The protest forced the government to change its policy.", key: "unknown", why: "The source does not say how long it lasted or what the government answered." },
        { id: "d", html: "The whole peasantry of Nariño took part.", key: "unknown", why: "The source gives one figure (about 5,000) and says the decision came from a national summit. It does not say who was there." },
      ],
      s2: "On 16 December 1991, twelve paramilitaries, supported by members of the Santander de Quilichao police, arrived at the El Nilo hacienda (Caloto, Cauca) and killed 20 Nasa people. Four years earlier the Nasa had occupied more than 500 hectares of the hacienda because they considered it part of their ancestral territory. After the massacre, within days, 5,000 Indigenous people re-occupied the hacienda and stayed permanently. Investigations point to the owner, Jorge Valencia, as an accomplice; other people responsible have not been investigated.",
      c2: "Comisión de la Verdad (2022), Valle y norte del Cauca, pp. 133–134. Adapted and translated.",
      stm: [
        { id: "1", html: "In 1987 the Nasa occupied more than 500 hectares of the El Nilo hacienda.", key: "occupation", why: "People entering and staying on the land." },
        { id: "2", html: "In 1991 twelve paramilitaries, supported by police members, killed 20 Nasa people at El Nilo.", key: "control", why: "Violence used to decide who holds the territory." },
        { id: "3", html: "Within days, 5,000 Indigenous people re-occupied the hacienda and stayed permanently.", key: "occupation", why: "Occupation again, as a response." },
        { id: "4", html: "Investigations point to the owner, Jorge Valencia, as an accomplice.", key: "ownership", why: "The person with legal title." },
        { id: "5", html: "The Nasa considered the hacienda part of their ancestral territory.", key: "ownership", alt: "occupation", why: "Defensible both ways: it is a <em>claim of right</em> (ownership) that justified the occupation." },
      ],
    },
    orinoquia: {
      place: "El Brasil, Puerto Gaitán", sourceLabel: "Source 1",
      bg: { title: "The Orinoquía: land that looked empty", paras: [
        "The Orinoquía is the region of the eastern plains, the Llanos, crossed by rivers that drain into the Orinoco. For centuries it was home to Indigenous peoples such as the Sikuani, who moved across wide territories following the seasons, the rivers and the hunting grounds. To many outsiders, and to many officials in Bogotá, this looked like “empty” land.",
        "Much of the plains were <em>baldíos</em>, public land owned by the Nation. Colombian law allows the State to grant baldíos to the people who work them, but with limits: under Law 160 of 1994, a person can receive no more than a set area, the <em>Unidad Agrícola Familiar</em>, precisely to stop public land from piling up in a few hands.",
        "From the 1980s, peasant colonists settled in municipalities such as Puerto Gaitán (Meta). At the same time, people with money and armed power took an interest in the region. Among them was Víctor Carranza, an emerald businessman who accumulated large areas of land in the plains and who was repeatedly accused of links with paramilitary groups, accusations he denied. In the 2000s the high plains (the Altillanura) also became a frontier for oil, including the Rubiales field in Puerto Gaitán, and for large agribusiness projects.",
        "In the 2010s, public bodies such as the Contraloría investigated how large companies had come to hold land that had once been baldíos granted to peasants, sometimes by buying many neighbouring plots and merging them into one.",
        "<mark>Keep in mind: a land grant (adjudicación) is a State document. Notice who received land from the State, and when.</mark>",
      ] },
      img: "../assets/img/llanos-manacacias.jpg", cap: "Puerto Gaitán from the Manacacías River.", credit: "CarlosE Duarte · CC BY 3.0 · Wikimedia Commons",
      s1: "According to the Truth Commission, El Brasil is a territory of 16,000 hectares near La Cristalina, in ancestral Sikuani territory. Peasants who arrived in Puerto Gaitán in the mid-1980s had occupied it, and the land agency (Incora) had granted them 3,000 hectares of those “baldío” (public) lands. In 1995, thirteen people close to Víctor Carranza, who lived in Bogotá and did not meet the requirements, received from Incora 13,000 hectares of the same territory.",
      c1: "Comisión de la Verdad (2022), p. 174. Adapted and translated.",
      claim: "“In 1995 Carranza’s men simply took the peasants’ land by force, without any State document.”",
      sub: [
        { id: "a", html: "Incora had granted the peasants 3,000 hectares of the territory.", key: "supported", why: "Stated in the text." },
        { id: "b", html: "In 1995 thirteen people close to Carranza received 13,000 hectares from Incora.", key: "supported", why: "Stated in the text." },
        { id: "c", html: "The 1995 hectares were taken without any State document.", key: "contradicted", why: "The source says they <em>received them from Incora</em>. The irregularity is that they did not meet the requirements, not that there was no document." },
        { id: "d", html: "The peasants lost their 3,000 hectares in 1995.", key: "unknown", why: "The source does not say when or how the peasants lost their land." },
      ],
      s2: "In 1999 paramilitaries burned La Cristalina and drove people out of the village; El Brasil became a base for armed groups. Between 2001 and 2007 the lands granted to the peasants were acquired by Carranza’s circle and merged into one property, Las Mercedes, later transferred to Agualinda Inversiones S.A. and then to the agricultural company Aliar–La Fazenda and ten companies of its directors. The ANT (the land agency that replaced Incora) revoked the grant for violating Law 160 of 1994 and its limits. A Contraloría table lists the merged properties: two of 999 hectares, one of 1,000 and one of 13,480 (Las Mercedes). Total extent: 16,478 hectares.",
      c2: "Comisión de la Verdad (2022), pp. 174–176, citing Contraloría General (2014). Adapted and translated.",
      stm: [
        { id: "1", html: "In 1999 paramilitaries burned La Cristalina and drove people out of the village.", key: "control", why: "Armed force deciding who stays." },
        { id: "2", html: "Between 2001 and 2007 the peasants’ land was acquired by Carranza’s circle and merged into one property, Las Mercedes.", key: "ownership", why: "Titles changing hands." },
        { id: "3", html: "Peasants had occupied the land in the mid-1980s.", key: "occupation", why: "People living and working on the land." },
        { id: "4", html: "The ANT revoked the grant for violating Law 160 of 1994 and its size limits.", key: "ownership", why: "A legal decision about who may hold title." },
        { id: "5", html: "El Brasil lies in ancestral Sikuani territory.", key: "occupation", alt: "ownership", why: "Defensible both ways: a long presence (occupation) that grounds a claim of right (ownership)." },
      ],
    },
    montes: {
      place: "El Carmen de Bolívar, Montes de María", sourceLabel: "Source 1",
      bg: { title: "Montes de María: from agrarian reform to mass purchases", paras: [
        "Montes de María is a subregion of hills and valleys between the departments of Bolívar and Sucre, close to the Caribbean. Its soils are fertile: tobacco, avocado, cassava, yam and cattle. In the 1960s and 1970s it was one of the strongholds of the Asociación Nacional de Usuarios Campesinos (ANUC), the peasant movement that pushed for agrarian reform; many families received plots through Incora, often after occupying haciendas.",
        "In the 1990s and early 2000s the region was among the worst hit by the armed conflict. Guerrilla fronts of the FARC and the ELN operated in the hills, and paramilitary groups arrived to fight them. Massacres such as El Salado (2000) and Chengue (2001) terrorised the population, and tens of thousands of people were displaced. Many families left their plots behind: some without selling them, some selling them cheaply, under fear or under debt.",
        "After the paramilitary demobilisation of the mid-2000s the region was described as “pacified”. It was then, roughly between 2008 and 2010, that companies and investors from outside bought large areas of land, often from families who had been displaced. Some buyers argued that they were investing in a region that needed it; victims’ organisations and journalists asked how free those sales really were.",
        "In 2011, Law 1448 created a process of land restitution. Judges began to examine whether buyers had acted in “good faith”, and in some cases ordered companies to give land back.",
        "<mark>Keep in mind: something can be legal on paper and still be contested. Notice which sentences are about legality and which are about justice.</mark>",
      ] },
      img: "../assets/img/montes-carmen.jpg", cap: "A street in El Carmen de Bolívar, where the mass land purchases were concentrated.", credit: "José David Román Ram… · CC BY 3.0 · Wikimedia Commons",
      s1: "The CNMH (2014, p. 45) says twenty businesspeople and companies, grouped in the “Corporación Amigos de Montes de María”, bought nearly 400 peasant plots and by 2008–2009 already controlled about 15,000 hectares (257 individual and 133 collective properties). Among the mechanisms it mentions are debt pressure, the sale of overdue loan portfolios and intermediaries. A report of the Superintendency of Notaries and Registry, quoted by La Silla Vacía (2011), notes the mass acquisition of about 37,273 hectares, mostly in the registry circle of El Carmen de Bolívar. One of the buyers answered that “everything is legal” (a statement by one party).",
      c1: "CNMH (2014), pp. 45–47; Osorio, C. (5 Jul 2011), La Silla Vacía. Adapted and translated.",
      claim: "“The Montes de María purchases were illegal, so the buyers are criminals who stole the peasants’ land.”",
      sub: [
        { id: "a", html: "Companies and individuals bought hundreds of peasant plots, reaching about 15,000 hectares by 2008–2009.", key: "supported", why: "Stated in the text (CNMH)." },
        { id: "b", html: "Debt pressure was one of the mechanisms of purchase.", key: "supported", why: "The CNMH mentions it among the mechanisms." },
        { id: "c", html: "Nobody involved says the purchases were legal.", key: "contradicted", why: "One of the buyers says “everything is legal”. A claim by one party, but it is there." },
        { id: "d", html: "The buyers broke the law.", key: "unknown", why: "The source does not say. A purchase can be legal on paper and unjust in context; that is the whole debate." },
      ],
      s2: "The Truth Commission (2022, pp. 139–141) reports that Cementos Argos S.A. had to return 1,224.8 hectares to peasant families by court order (rulings on 32 plots, in 16 cases) and that the company had accumulated about ten thousand hectares for an agroforestry project. According to the Commission, Argos answered that it entered with government subsidies and forestry incentives, answering the call to invest in the most affected zones. The judges rejected the argument of “good faith free of fault”. The Superintendency report adds that 41% of the plots were Family Agricultural Units that Incoder had granted to landless peasants, and that a hectare cost about 300,000 pesos in 2008 and over two million in 2011.",
      c2: "Comisión de la Verdad (2022), pp. 139–141; Osorio (2011). Adapted and translated.",
      stm: [
        { id: "1", html: "Argos had to return 1,224.8 hectares to peasant families by court order.", key: "ownership", why: "A ruling about who holds title." },
        { id: "2", html: "The company accumulated about ten thousand hectares for an agroforestry project.", key: "use", alt: "ownership", why: "Defensible both ways: the purpose is use (agroforestry), the act is accumulation of titles." },
        { id: "3", html: "Debt pressure and the sale of overdue loan portfolios were among the mechanisms of purchase.", key: "control", why: "Pressure that shapes who can keep the land." },
        { id: "4", html: "41% of the plots were Family Agricultural Units granted by Incoder to landless peasants.", key: "ownership", why: "Titles granted by the State." },
        { id: "5", html: "A hectare cost about 300,000 pesos in 2008 and over two million in 2011.", key: "ownership", why: "The market value of land that changes hands." },
      ],
    },
  };

  /* ------------------------------------------------------------- CRITERIA */
  const LV = (a, b, c, d) => [{ lv: "DI+", html: a }, { lv: "DD", html: b }, { lv: "DL", html: c }, { lv: "DE", html: d }];
  const CRITERIA = [
    { id: "ident", group: "Individual source interpretation", label: "Identification and description",
      ladder: LV("Identifies the source and describes some relevant features, but omits important details or context.", "Identifies the source but gives an incomplete or partly inaccurate description.", "Accurately identifies the source and describes its relevant features.", "Describes the source precisely, including its context, purpose or perspective where available."),
      mod: { img: "../assets/img/llanos-cusiana.jpg", cap: "The Cusiana River in Maní (Casanare), an oil-producing area.", credit: "Nicolas Ramirez · CC BY-SA 4.0 · Wikimedia Commons",
        task: "Three students describe this photograph. Rank the descriptions from best to weakest, then explain where you draw the line between the best and the second.",
        items: [
          { k: "A", html: "A photograph of the Cusiana River at Maní, Casanare; according to the caption, an oil-producing area. It shows a wide, brown river with tree-covered banks and an overcast sky. No people, buildings or oil infrastructure are visible, and the photo has no date." },
          { k: "B", html: "A beautiful river in the plains, where oil companies exploit the land and the local people have been left with nothing." },
          { k: "C", html: "A river with some trees on the sides and clouds in the sky." } ],
        key: ["A", "C", "B"],
        whys: { A: "Names the source, describes what is visible, and says what is <em>not</em> there. Close to DE.", C: "Accurate but incomplete: no place, no caption, no limits.", B: "Mixes description with claims the photograph does not show (exploitation, “left with nothing”). Interpretation disguised as description." } } },
    { id: "interp", group: "Individual source interpretation", label: "Interpretation",
      ladder: LV("Offers a partly supported interpretation, but relies on general observations or overlooks important details.", "Offers a plausible but general interpretation.", "Draws a relevant conclusion supported by details in the source.", "Develops a careful interpretation and distinguishes what the source shows from what it cannot establish."),
      mod: { img: "../assets/img/arauca-oleoducto.jpg", cap: "Map of the Caño Limón–Coveñas pipeline: Arauca’s oil travels to the Caribbean Sea.", credit: "Dr Brains · CC0 · Wikimedia Commons",
        task: "Three students interpret this map. Rank them from best to weakest, then explain what the best one does that the others do not.",
        items: [
          { k: "A", html: "The map shows a route that connects oil from Arauca to a port on the Caribbean, so this region’s oil mattered to the national economy. It does not show how much oil moved, who benefited, or what happened to the land along the route." },
          { k: "B", html: "This map proves that Arauca was exploited by foreign companies, which took the oil and left the department poor." },
          { k: "C", html: "This is a map of an oil pipeline from Arauca to the sea." } ],
        key: ["A", "C", "B"],
        whys: { A: "A conclusion that stays inside what the map shows, plus what it cannot establish. Close to DE.", C: "Accurate but only restates the caption. General, with no conclusion (DD).", B: "Confident claims (foreign companies, poverty) that a map of a route cannot show. Unsupported (DI)." } } },
    { id: "reason", group: "Individual source interpretation", label: "Historical reasoning",
      ladder: LV("Offers a relevant explanation, but connections between land ownership, territorial change and violence remain partial.", "Makes a limited or vague connection.", "Explains how the source helps investigate land, territory or violence.", "Uses the source to develop a qualified historical inference and identifies a limitation or question."),
      mod: { task: "Source: <em>“Between 1980 and 2012, 1,441 grantees received 34,003 hectares of land in Orito, Putumayo”</em> (CNMH, 2015). Three students use it to reason about land and violence. Rank them from best to weakest, then explain what separates the best from the second.",
        items: [
          { k: "A", html: "These grants show the State formalised ownership for many colonists. But 34,003 hectares over 32 years does not tell us whether the grants reached the people evicted in the 1960s. To link land and violence I would compare the grantees with the lists of the evicted." },
          { k: "B", html: "The State gave land to many colonists, so land was not a cause of violence in Orito." },
          { k: "C", html: "There were 1,441 land grants. This shows that land was important in Orito." } ],
        key: ["A", "C", "B"],
        whys: { A: "A qualified inference, a limitation, and a next question. Close to DE.", C: "A vague connection: “important” could mean anything (DD).", B: "A strong conclusion from one number. It jumps from “grants exist” to “land was not a cause”." } } },
    { id: "profile", group: "Regional research brief", label: "Regional profile",
      ladder: LV("Provides a basic regional profile, but important geographical or historical context is missing.", "Partial, with limited geographical or historical context.", "Accurate and relevant geographical and historical profile.", "Integrates geographical, historical, social and economic dimensions."),
      mod: { task: "Three students open a regional profile of Puerto Gaitán (Meta, in the Orinoquía). Rank the openings from best to weakest, then explain what the best one includes that the others leave out.",
        items: [
          { k: "A", html: "Puerto Gaitán lies on the Manacacías River, in the plains of the Meta. It is ancestral Sikuani territory; peasant colonists arrived in the mid-1980s and the State granted them land, and later the same territory became a case of land concentration. Geography, peoples, State and economy all shape what happened here." },
          { k: "B", html: "The Orinoquía is a region of plains, rivers, cattle and oil." },
          { k: "C", html: "Puerto Gaitán is in the Amazon region, and its land has always belonged to large companies." } ],
        key: ["A", "B", "C"],
        whys: { A: "Place, peoples, State action and economy, in a few lines. Close to DE.", B: "True but generic: it could describe almost any plains region (DD).", C: "Two errors: the Amazon is the wrong region, and “always” erases the Sikuani and the colonists (DI)." } } },
    { id: "evid", group: "Regional research brief", label: "Evidence",
      ladder: LV("Uses some specific evidence, but it is limited or not consistently integrated into the argument.", "Some relevant evidence, but gaps in selection or referencing.", "At least three relevant, traceable pieces of evidence.", "Selects particularly revealing evidence and explains its significance and limitations."),
      mod: { task: "Claim: <em>“Land became concentrated in Montes de María after 2000.”</em> Three students support it with evidence. Rank them from best to weakest, then explain what makes evidence “traceable”.",
        items: [
          { k: "A", html: "A report of the Superintendency of Notaries and Registry, quoted by La Silla Vacía (5 July 2011), notes the mass acquisition of about 37,273 hectares, mostly in El Carmen de Bolívar. Limit: it counts purchases; it does not say who sold under pressure and who sold freely." },
          { k: "B", html: "Everyone knows that rich people bought a lot of land there." },
          { k: "C", html: "An article says that about 37,000 hectares were bought." } ],
        key: ["A", "C", "B"],
        whys: { A: "Specific, dated, located, and it says what the evidence cannot show. Close to DE.", C: "The number is right but you cannot find it again: which article, by whom, when? (DD: gaps in referencing).", B: "No evidence at all: “everyone knows” is not a source (DI)." } } },
    { id: "question", group: "Regional research brief", label: "Research question",
      ladder: LV("Identifies a relevant historical problem, but the question remains broad or only partly focused.", "Identifies a topic but not a focused historical problem.", "Focused question connects land, territory and historical change.", "Question invites a nuanced explanation and guides the selection of visual evidence."),
      mod: { task: "Three groups propose a research question for the El Brasil case (Puerto Gaitán). Rank them from best to weakest, then explain why the question you ranked last would not help a group decide what evidence to look for.",
        items: [
          { k: "A", html: "How did irregular land grants and later paramilitary control change who held land in El Brasil (Puerto Gaitán) between 1985 and 2007?" },
          { k: "B", html: "Why is there so much violence in the Llanos?" },
          { k: "C", html: "What is El Brasil and where is it?" } ],
        key: ["A", "C", "B"],
        whys: { A: "A problem, a place and a period: it tells you which evidence to look for.", C: "A topic, not a problem: it can be answered with a map (DD).", B: "Too broad to guide any project: it could take a lifetime (DI). Debatable: some will say C is weaker. Read the rubric on both." } } },
  ];

  /* -------------------------------------------------------------- STEPS */
  function steps(S) {
    const A = S.a || {};
    const studied = A.region;
    const ck = studied ? CASE_FOR[studied] : null;
    const cs = ck ? CASES[ck] : null;
    const own = studied ? REGION_NAME[studied] : "your region";
    const crit = CRITERIA.find((c) => c.id === (A.crit === "unsure" ? "interp" : A.crit));

    const s0 = { id: "s0", name: "Start", title: "How this works", final: "L0", blocks: [
      { t: "html", html: '<div class="flow"><div><b>Read</b><span>Four readings and two sources. Read them properly: the questions depend on them.</span></div><div><b>Commit</b><span>Take a position <em>before</em> you see more.</span></div><div><b>Reveal</b><span>New evidence arrives. What changes?</span></div><div><b>Judge</b><span>Rank answers on the skill you need most.</span></div><div><b>Defend</b><span>Write the questions you hope nobody asks.</span></div></div>' },
      { t: "p", html: "Expect to <b>read a lot and write a little</b>. Length earns nothing: a sharp 40 words beats 200 vague ones. After you <b>lock</b> an answer you cannot change it, because the point is to see how your thinking moves. Your PDF keeps both the first version and the revised one." },
      { t: "note", tone: "rule", html: RULE },
      { t: "choice", id: "region", label: "Which region did you study in the atlas project?", opts: REGIONS },
      { t: "lock", id: "L0", label: "Start", needs: ["region"], plain: true },
    ] };

    const sR = { id: "sR", name: "Read", title: "The toolkit for everything that follows", final: "LR", blocks: [
      { t: "p", html: "Everything else on this page uses these five habits. Read the whole text before you answer." },
      R_TOOLKIT,
      R_TOOLKIT_CHECK,
      { t: "field", id: "habit", label: "Which habit have you broken most often in your own work this year? Describe one moment when it happened and what you would write now.", max: 60 },
      { t: "lock", id: "LR", label: UI.lock, needs: ["rc1", "habit"] },
    ] };

    const s1 = { id: "s1", name: "Commit", title: cs ? cs.place : "", final: "L1", showIf: !!cs, blocks: cs ? [
      { t: "p", html: "This case comes from a region you did <b>not</b> study, so you cannot lean on what you already know. First the background, then the source." },
      { t: "reading", id: "r-bg-" + ck, kicker: "Reading 2", title: cs.bg.title, paras: cs.bg.paras, cite: "Background written for this activity from Comisión de la Verdad (2022) and CNMH reports." },
      { t: "field", id: "predict", label: "Before you read the source: given this background, what do you expect it to show? One sentence.", max: 30 },
      { t: "source", label: cs.sourceLabel, img: cs.img, cap: cs.cap, credit: cs.credit, html: cs.s1, cite: cs.c1 },
      { t: "note", tone: "info", html: "<b>A classmate says:</b> " + cs.claim },
      { t: "triage", id: "claims", label: "Split the claim. For each statement, what does <u>this source alone</u> let you say? <em>Supported</em>: the source says it. <em>Contradicted</em>: the source says otherwise. <em>Can't tell</em>: the source is silent.", items: cs.sub, opts: CLAIM_OPTS, fb: "L1", labels: CLAIM_LABEL },
      { t: "field", id: "need", label: "What is the one document or fact you would need to see before backing the whole claim?", max: 40 },
      { t: "field", id: "rewrite1", label: "Rewrite the claim so that it says only what this source supports.", max: 40 },
      { t: "lock", id: "L1", label: UI.lock, needs: ["predict", "claims", "need", "rewrite1"] },
      { t: "after", lock: "L1", blocks: [
        { t: "note", tone: "info", html: "Compare your marks with the ones above, and your prediction with what the source actually said. Where did it surprise you?" } ] },
    ] : [] };

    const s2 = { id: "s2", name: "Reveal", title: "A second source, and four words", final: "L3", showIf: !!cs, blocks: cs ? [
      { t: "p", html: "Before the second source, a reading about the four words that historians of land keep apart." },
      R_LAND,
      { t: "source", label: "Source 2", html: cs.s2, cite: cs.c2 },
      { t: "html", html: '<div class="concepts"><b>The four words, in one line each</b><div><i>Ownership</i> who holds legal title</div><div><i>Use</i> what the land is used for</div><div><i>Occupation</i> who lives or works on it</div><div><i>Control</i> who decides, even by force, what happens on it</div></div>' },
      { t: "triage", id: "concepts", label: "Which of the four does each statement speak about? One of them can honestly be read two ways.", items: cs.stm, opts: CONCEPTS, fb: "L2", labels: CONCEPT_LABEL, concept: true },
      { t: "field", id: "unsure", label: "Pick the statement you were least sure about. What made it hard to place?", max: 40 },
      { t: "lock", id: "L2", label: UI.lock, needs: ["concepts", "unsure"] },
      { t: "after", lock: "L2", blocks: [
        { t: "recap", ids: ["rewrite1"], label: "Your claim from the Commit step (locked)" },
        { t: "field", id: "revise", label: "Revise the claim now that you have both sources. What do you keep, what do you drop, what do you add?", max: 60 },
        { t: "field", id: "careful", label: "Which of the four words (ownership, use, occupation, control) are you now most careful with, and why? Use one idea from Reading 3.", max: 40 },
        { t: "field", id: "mine", label: "Back to YOUR region (" + own + "). Find one sentence from your own atlas that this exercise forces you to weaken, split or back up with evidence. Write the old sentence and the new one.", max: 60 },
        { t: "lock", id: "L3", label: UI.lock, needs: ["revise", "careful", "mine"] },
      ] },
    ] : [] };

    const s3blocks = [
      { t: "p", html: "Open your Toddle feedback for the two activities (source interpretation and regional research brief). Which criterion cost you the most points? Pick it: the next exercise is built around that skill." },
      { t: "choice", id: "crit", label: "The criterion that cost me the most:", group: true,
        opts: CRITERIA.map((c) => ({ v: c.id, l: c.label, g: c.group })).concat([{ v: "unsure", l: "I don't remember / not sure (we'll use Interpretation)", g: "Not sure" }]) },
    ];
    if (crit) {
      const m = crit.mod;
      s3blocks.push({ t: "h", html: crit.label });
      if (m.img) s3blocks.push({ t: "source", label: "Source", img: m.img, cap: m.cap, credit: m.credit, html: "", cite: "" });
      s3blocks.push({ t: "p", html: m.task });
      s3blocks.push({ t: "rank", id: "rank", items: m.items, key: m.key, whys: m.whys, fb: "L4" });
      s3blocks.push({ t: "field", id: "line", label: "Where do you draw the line between your first and your second? Quote the words that decide it.", max: 60 });
      s3blocks.push({ t: "lock", id: "L4", label: UI.lock, needs: ["rank", "line"] });
      s3blocks.push({ t: "after", lock: "L4", blocks: [
        { t: "ladder", title: "What the rubric says for “" + crit.label + "”", levels: crit.ladder },
        { t: "field", id: "differ", label: "Where did your ranking differ from the one above, or why did it match? What does that tell you about how you judge quality?", max: 40 },
        { t: "lock", id: "L5", label: UI.lock, needs: ["differ"] } ] });
    }
    const s3 = { id: "s3", name: "Judge", title: "The skill you need most", final: "L5", blocks: s3blocks };

    const s4 = { id: "s4", name: "Defend", title: "Get to the hard questions first", final: "L6", blocks: [
      { t: "p", html: "When you present, you will be asked follow-up questions about <u>your own reasoning</u>. Read this first." },
      R_DEFEND,
      { t: "field", id: "q1", label: "Question 1 — the hardest question I could be asked about my answers today.", max: 25 },
      { t: "field", id: "q2", label: "Question 2 — a question about something I am not sure of.", max: 25 },
      { t: "field", id: "q3", label: "Question 3 — a question that tests whether I understand why, not only what.", max: 25 },
      { t: "choice", id: "scary", label: "The one that scares me most:", opts: [{ v: "q1", l: "Question 1" }, { v: "q2", l: "Question 2" }, { v: "q3", l: "Question 3" }] },
      { t: "field", id: "answer", label: "My best answer to that one. Use the moves from Reading 4: what I know and how, what I don’t know, what would settle it.", max: 80 },
      { t: "check", id: "tick", label: UI.finish.tick },
      { t: "lock", id: "L6", label: UI.lock, needs: ["q1", "q2", "q3", "scary", "answer", "tick"] },
    ] };

    return [s0, sR, s1, s2, s3, s4];
  }

  window.REC_CONTENT = { UI, steps, CRITERIA, CASES, CASE_FOR, REGION_NAME, CLAIM_LABEL, CONCEPT_LABEL, RULE };
})();
