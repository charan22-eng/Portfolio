// Each entry is [GitHub slug, display title, overview, tools].
const github = 'https://github.com/charan22-eng/';
const repos = [
 ['replayable-log-pipeline','Replayable Log Pipeline','A parser bug can change the meaning of old logs. I kept the original bytes so analysts can compare parser versions and rebuild the search index. A 15-minute test reconciled 1,730,929 events between the archive and the index.','Rust · Kafka · OpenSearch · React'],
 ['SiteSync','SiteSync','I built SiteSync to turn field notes into schedule updates a planner can verify. Across 120 synthetic reports, it recommended 67 correct matches and sent 53 to review. None of the recommendations were wrong.','Python · SQLite · Primavera P6'],
 ['Respro','Respro','I used trial Git merges to distinguish conflicts from edits to a shared file. In 100 historical Flask merge replays, a file-overlap check raised 11 false alarms. Respro correctly identified all 16 conflicts and 84 clean merges.','Node.js · Git · PostgreSQL'],
 ['Permission-Aware-Multi-Tenant-RAG','Permission-aware RAG','Two people can ask the same question and have different access rights. This retrieval service checks each passage before generation. In 36 test requests across three tenants, no unauthorized text reached the simulated generator.','FastAPI · Qdrant · SQLite'],
 ['Api-Failure-Prediction-System','API Latency Monitor','Flags unusual API response times from a stream of endpoint measurements.','Spring Boot · Kafka · Python · Isolation Forest'],
 ['Peer-to-Peer-Encrypted-File-Transfer','Peer/Link','Moves files between browsers with a relay fallback when direct connections fail.','WebRTC · WebSocket · Node.js'],
 ['CampusRule-Compiler','CampusRule Compiler','Compiles rules written in a small language for campus policies.','C11 · Make'],
 ['RAGX','RAGX','Answers cricket questions by combining player statistics and semantic search.','Python · RAG'],
 ['TalentScope-Multi-Model-Edition','TalentScope','Compares seven prediction models and shows reviewers where they disagree.','Python · Machine learning'],
 ['doc-summaries','Digest','Streams document summaries with adjustable length and format.','Gemini · AI'],
 ['Bharat-Builds-Tour','Virasat','Organizes estate paperwork by prerequisites and links each step to its source.','Graph algorithms · Retrieval'],
 ['Cyberbullying-Detection-System','Cyberbullying Detection','Flags potentially abusive messages for human review.','Django · MySQL · Python'],
 ['forage-midas','Midas','Starter repository fork for the JPMorgan Chase software engineering simulation.','Forage · Java'],
 ['kala','Kala','Builds craft listings from short videos and supports multilingual negotiation.','NestJS · FFmpeg · Vision'],
 ['kala-vaani','Kala Vaani','Helps artisans manage product catalogs, retail orders and wholesale sales.','React Native · NestJS · PostgreSQL'],
 ['letter_buddy_Hacktoberfest-01','Letter Buddy','Reads complex letters and extracts deadlines offline.','OCR · Accessibility'],
 ['LLM-API-Integration','Sage','A study assistant that explains concepts and remembers follow-up questions.','FastAPI · Gemini'],
 ['PitchForge','PitchForge AI','Turns project documentation into a pitch deck and identifies missing business details.','AI · Algorand'],
 ['Prompt-Engineering','Prompt experiments','Compares prompting strategies on a locally hosted language model.','Ollama · Qwen · Python'],
 ['rag-v','Retrieval walkthrough','A Python implementation of document loading, chunking, embeddings and retrieval.','Python · RAG'],
 ['charan22-eng','GitHub Profile','Project directory, résumé and engineering benchmarks.','SVG · Markdown']
];
const featured = [
 ['Replayable <em>log</em><br>pipeline','Watch demo',github+repos[0][0]+'/releases/download/v0.2.0/demo.mp4','<img src="assets/console.png" alt="Log replay console" loading="lazy">'],
 ['Site<em>Sync</em>','Live demo','https://sitesync-field-to-p6.speckledeagle16.chatgpt.site/workspace','<img src="assets/viaduct.webp" alt="Viaduct under construction" loading="lazy"><b>SiteSync</b>'],
 ['Res<em>pro</em>','Get Respro','https://respro-download.vercel.app/','<img src="assets/pine.webp" alt="Respro branching pine" loading="lazy"><b>Respro</b>'],
 ['Permission<em>-aware</em><br>RAG','Access tests',github+repos[3][0]+'/blob/main/app/test_access.py','<div class="access"><strong>Retrieval access</strong><div><b>36</b> test requests</div><div><b>03</b> tenants</div><div><b>00</b> unauthorized passages</div></div>']
];
const services = [
 ['Backend systems','Java, Spring Boot, Python, FastAPI, Node.js','I design APIs, model data and build services that move work between systems. SiteSync, for instance, turns field notes into updates a planner can review.'],
 ['Data pipelines','Rust, Kafka, OpenSearch, PostgreSQL','I build collectors and processing pipelines that preserve source records so a team can reproduce results after a change.'],
 ['Applied AI','Qdrant, Sentence Transformers, Gemini, scikit-learn','I work on search, retrieval and classification. I test what happens when permissions change or different models disagree.'],
 ['Developer tools','Git, GitHub, CI/CD, Docker','I build tools that help teams review code. Respro checks whether a pair of changes can actually merge.'],
 ['Web development','React, TypeScript, JavaScript, HTML and CSS','I build interfaces for technical work, from log inspection and comparison to document summaries.'],
 ['Field integration','SQLite, Primavera P6, Spreadsheets, Data validation','I connect existing workflows to software and keep source evidence visible when an update needs human judgment.']
];
const stacks = [
 ['Rust','Java','Python','TypeScript','JavaScript','React','Next.js','C11'],
 ['Spring Boot','FastAPI','Node.js','Django','PostgreSQL','MongoDB','SQLite','NestJS'],
 ['Kafka','OpenSearch','Docker','Git','GitHub Actions','CI/CD','WebRTC','REST APIs'],
 ['Qdrant','scikit-learn','Sentence Transformers','Gemini','Ollama','RAG','OCR','Qwen']
];

const studies = [
  {
    metric:'1,730,929 events reconciled',
    flow:['Raw logs','Kafka','Archive','Replay','OpenSearch'],
    built:'I kept the original bytes and pinned two parser releases to the same archived input. I compared event IDs and input hashes before looking at changes in the parsed fields.',
    test:'Four workers admitted 1,923 events per second in a 15-minute benchmark. After the queues drained, every admitted event was present in both storage and search.',
    limit:'Keeping raw logs costs storage. It makes recovery possible without asking the original source to resend data. Throughput fell short of 2,000 events per second and p95 search visibility was 5.18 seconds against a five-second goal.',
    proof:'/blob/main/docs/validation.md',
    title:'How to check a replay of 1.73 million events',
    lead:'A parser fix can make yesterday’s logs look different. How do I know the difference came from the fix itself?',
    paragraphs:[
      'I start by freezing the input. Both parser versions receive the same archived bytes. Before comparing a single parsed field, I check that the event IDs and input hashes match. Otherwise a missing record could look like a change in parser behavior.',
      'The other trap is counting too early. A worker can admit an event while the search index is still catching up. I let the queues drain before reconciling all 1,730,929 admissions. Skipped requests stay outside that count.',
      'Completeness and speed answered different questions in this run. The counts matched, yet p95 visibility took 5.18 seconds. My next experiment would measure time spent waiting in each queue before tuning the batch size.'
    ]
  },
  {
    metric:'120 synthetic reports · 87% recall',
    flow:['Field diary','Extract update','Match activity','Planner review','P6 export'],
    built:'I mapped field observations to schedule activities and kept each source note attached. Planners can check uncertain suggestions and inspect the supporting evidence before export.',
    test:'Across 120 synthetic cases, SiteSync recovered 67 of 77 known links and held all 43 cases that required review. Precision was 100% and recall was 87% on this set.',
    limit:'Nine of the ten misses came from Hindi or mixed-language reports without an activity ID. Adding the ID raised accuracy on that slice from 3 of 12 to 12 of 12. A field pilot should make entering that ID easy.',
    proof:'/blob/main/samples/evaluation_results.json',
    title:'When a field report should go back to a planner',
    lead:'“Testing started at 08:10” is a useful observation. On a schedule with dozens of testing activities, it is a risky instruction.',
    paragraphs:[
      'I separate extracting an observation from deciding where it belongs. The first step captures what happened and when. The second looks for evidence such as an activity ID, discipline and location. The original diary line stays available throughout.',
      'When two activities still fit, I send the note to a planner. That makes an unresolved match visible and gives the reviewer something concrete to check.',
      'I expanded the original 24 reports to 120 synthetic cases. Of the 12 Hindi or mixed-language reports without an activity ID, only three matched. Including the ID resolved all 12. That gives me a concrete change to test in the field: put the activity picker next to the diary entry.'
    ]
  },
  {
    metric:'100 Flask merge replays · 11 false alarms avoided',
    flow:['Pull requests','Pin revisions','Trial merge','Review'],
    built:'I used trial Git merges to differentiate file overlap from reproducible conflicts. I invalidated comparisons when a peer revision changed or closed.',
    test:'In a sample of 100 Flask merge replays, 27 branch pairs touched the same file. Only 16 actually conflicted. Trial merges agreed with Git on every pair, including the 11 clean merges that file overlap flagged.',
    limit:'Trial merges take more work than comparing filenames. A clean textual merge can still change behavior, so tests and code review remain necessary.',
    proof:'/blob/main/docs/merge-benchmark.md',
    title:'Why two edits to the same file can merge cleanly',
    lead:'Two pull requests touch the same file. That is a useful reason to look closer, but it tells me very little about whether Git can merge them.',
    paragraphs:[
      'Imagine one branch changes a validation rule near the top of a file and the other fixes a label at the bottom. A filename comparison flags both. A trial merge lets Git test the actual edits against their shared history.',
      'I tie each result to the revisions that produced it. If a peer branch moves, a cached comparison can mislead the reviewer. Invalidating the affected result keeps the rest of the review useful.',
      'Even a clean merge has a limit. A new validation rule could reject a value that another branch now sends. Only a behavioral test or a careful review can catch that interaction.'
    ]
  },
  {
    metric:'0 unauthorized passages · 36 test requests',
    flow:['Signed request','Tenant scope','Qdrant','Access check','Generator'],
    built:'I scoped retrieval to signed tenant, user and role claims. I checked access before passing text to the generator and tested the returned IDs and generator input separately.',
    test:'Across 36 signed requests to a synthetic collection, no unauthorized passage reached the simulated generator. Six empty permission cases skipped generation.',
    limit:'Identical embeddings isolate permission behavior. This fixture cannot establish answer quality, relevance or production security.',
    proof:'#isolation-results',
    title:'Why I check the text sent to a RAG model',
    lead:'A response can show only allowed citations while the model has already seen a restricted passage. Checking the response alone misses that failure.',
    paragraphs:[
      'I built a fixture with 15 synthetic passages and identical embeddings. That removes semantic similarity as a convenient explanation for why a particular passage was absent. Access rules have to do the work.',
      'For each signed request I inspect two outputs. The client should receive only permitted IDs, and the simulated generator should see only permitted text. When there is no authorized context, the safest behavior in this test is to skip generation.',
      'All 36 requests passed those checks. A separate retrieval evaluation would need varied embeddings, relevant documents and real questions. This test answers only the access question.'
    ]
  }
];
