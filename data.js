// Each entry is [GitHub slug, display title, overview, tools].
const github = 'https://github.com/charan22-eng/';
const repos = [
 ['replayable-log-pipeline','Replayable Log Pipeline','A parser bug can change the meaning of old logs. I kept the original bytes so analysts can compare parser versions and rebuild the search index. A 15-minute test reconciled 1,730,929 events between the archive and the index.','Rust · Kafka · OpenSearch · React'],
 ['SiteSync','SiteSync','Site supervisors write about progress in diaries and spreadsheets. SiteSync matches each update to a schedule activity and sends uncertain matches to a planner. In a test with 24 synthetic reports, it recovered 16 of 17 known links without recommending a wrong one.','Python · SQLite · Primavera P6'],
 ['Respro','Respro','Two pull requests can edit the same file and still merge cleanly. Respro runs a trial Git merge to identify actual conflicts. Reviewers can then inspect the changes and assign follow-up tasks from the same workspace.','Node.js · Git · PostgreSQL'],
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
