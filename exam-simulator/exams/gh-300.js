window.EXAM_CATALOG = window.EXAM_CATALOG || { defaultExam: "gh-300", exams: {} };

// Authoring helper: write the correct choice(s) first; the source position is rotated per question id.
// The app also randomizes the displayed order on every run.
function gh300Question(id, domain, prompt, choices, correct, rationale) {
  const ids = ["a", "b", "c", "d", "e"];
  const shift = Number(id.slice(1)) % choices.length;
  const answerId = index => ids[(index - shift + choices.length) % choices.length];
  return {
    id, domain, type: Array.isArray(correct) ? "multi" : "single", prompt,
    options: choices.map((_, index) => ({ id: ids[index], text: choices[(index + shift) % choices.length] })),
    answer: Array.isArray(correct) ? correct.map(answerId) : answerId(correct),
    rationale
  };
}

function gh300Order(id, domain, prompt, choices, sequence, rationale) {
  const question = gh300Question(id, domain, prompt, choices, sequence, rationale);
  question.type = "order";
  return question;
}

window.EXAM_CATALOG.exams["gh-300"] = {
  id: "gh-300",
  version: "1.0.0",
  code: "GH-300",
  title: "GitHub Copilot",
  heroTitle: "Code with<br><em>confidence.</em>",
  description: "Practice responsible use, Copilot features in the IDE and CLI, data flow, prompt engineering, productivity, and privacy controls. Every answer includes a short lesson.",
  durationMinutes: 60,
  source: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-300",
  domains: {
    responsible: "Use GitHub Copilot responsibly",
    features: "Use GitHub Copilot features",
    architecture: "Understand GitHub Copilot data and architecture",
    prompting: "Apply prompt engineering and context crafting",
    productivity: "Improve developer productivity with GitHub Copilot",
    privacy: "Configure privacy, content exclusions, and safeguards"
  },
  caseStudies: {},
  questions: [
    // Use GitHub Copilot responsibly: 7/40 = 17.5% (official 15-20%).
    gh300Question("r01","responsible","Copilot suggests a function that compiles and passes a quick manual test, but it uses a deprecated cryptographic API. What should the developer do before committing it?",["Review the suggestion like any other code, then run tests and security scanning","Commit it because Copilot suggestions are already security-checked","Ask Copilot to confirm its own suggestion is secure and skip review","Disable inline suggestions for the rest of the project"],0,"The developer stays accountable for committed code. Copilot output can be plausible yet outdated or insecure, so it needs the same review, testing, and security scanning as human-written code. Asking the model to vouch for itself is not independent validation."),
    gh300Question("r02","responsible","Which two statements describe real limitations of generative AI coding tools?",["They can produce plausible-looking code that is incorrect","Output can reflect biases or gaps in the data the model learned from","They always return identical output for the same prompt and context","They guarantee every suggestion uses the latest library versions"],[0,1],"Generative models predict likely output, so they can be confidently wrong and can inherit bias or gaps from training data. Output can vary between requests, and models have no guarantee of using current APIs."),
    gh300Question("r03","responsible","A manager proposes skipping peer review for code written mostly by Copilot, because the model was trained on high-quality code. What is the best response?",["Keep review requirements, because accountability stays with the people who commit the code","Skip review only for files under 50 lines","Replace human review with a second Copilot prompt","Skip review when the unit tests pass"],0,"Training data quality does not guarantee correctness for your context. Human review catches logic, security, and design problems that passing tests and another model prompt can miss."),
    gh300Question("r04","responsible","A developer wants to debug a production issue by pasting real customer records into Copilot Chat. Which approach best supports responsible use?",["Use anonymized or synthetic data and follow the organization's data-handling policy","Paste the real records because chat sessions are always private","Paste the records into a public gist and link it in chat","Paste only the customers with the most complete records"],0,"Sensitive data should be minimized or replaced with representative sample data, in line with company policy. Assuming privacy, or exposing the data more widely, increases risk rather than reducing it."),
    {
      id: "r05", domain: "responsible", type: "yesno", label: "HOTSPOT",
      prompt: "You are writing guidance for developers who use Copilot.",
      options: [
        { id: "s1", text: "The developer remains accountable for code they commit, even when Copilot wrote it." },
        { id: "s2", text: "Copilot output is guaranteed to be free of security vulnerabilities." },
        { id: "s3", text: "A Copilot Chat answer can describe an API that is outdated or does not exist." }
      ],
      answer: { s1: "yes", s2: "no", s3: "yes" },
      rationale: "Box 1: Yes. Responsibility for committed code stays with the people who commit it. Box 2: No. There is no guarantee of secure output, so scanning and review remain necessary. Box 3: Yes. Models can invent or misremember APIs, so answers must be verified against documentation."
    },
    {
      id: "r06", domain: "responsible", type: "match", label: "DRAG DROP",
      prompt: "Match each AI-usage risk to the mitigation that most directly addresses it.",
      options: [
        { id: "m1", text: "Copilot recommends a package name that may not exist or may be untrusted" },
        { id: "m2", text: "Generated test data under-represents some user groups" },
        { id: "m3", text: "Less experienced developers accept suggestions without understanding them" },
        { id: "m4", text: "Secrets stored in a configuration file could be sent as context" }
      ],
      choices: [
        { id: "dep", text: "Verify the dependency in the package registry before adding it" },
        { id: "data", text: "Review the data for representativeness and edge cases" },
        { id: "rev", text: "Require code review and ask the author to explain the change" },
        { id: "excl", text: "Configure content exclusions for that file" },
        { id: "temp", text: "Increase the model temperature" }
      ],
      answer: { m1: "dep", m2: "data", m3: "rev", m4: "excl" },
      rationale: "Each harm has a matching control: confirm the dependency is real and trusted, check the data for coverage, use review to build understanding, and use content exclusions to keep sensitive files out of context. Raising temperature adds randomness and mitigates none of these."
    },
    gh300Question("r07","responsible","An engineering director wants a repeatable way to operate Copilot responsibly across 200 developers. Which combination is the best fit?",["Documented usage guidelines, mandatory review, organization policies, and developer training","A single announcement email and no further controls","Disabling all Copilot features except inline suggestions","Allowing each developer to define their own review rules"],0,"Responsible operation combines clear guidance, enforced review, configured policies, and training. A one-off message has no enforcement, and removing features does not by itself make usage responsible."),

    // Use GitHub Copilot features: 11/40 = 27.5% (official 25-30%).
    gh300Question("f01","features","A repository contains a folder of files holding credentials and proprietary algorithms. Repository admins want Copilot to ignore them for every contributor. What should they configure?",["A content exclusion for those paths in repository settings","An entry in .gitignore for those paths","Close the files before using Copilot","Turn off Copilot for the whole organization"],0,"Content exclusions apply to chosen paths for everyone who works in the repository. .gitignore controls Git tracking, not Copilot context, and asking each person to close files is not an enforceable control."),
    {
      id: "f02", domain: "features", type: "match", label: "DRAG DROP",
      prompt: "Match each requirement to the Copilot capability that fits best.",
      options: [
        { id: "u1", text: "Complete the current line while the developer types" },
        { id: "u2", text: "Ask why a function behaves a certain way and get an explanation" },
        { id: "u3", text: "Make a described change across a chosen set of files and review the diffs" },
        { id: "u4", text: "Plan a task, edit files, run commands, and iterate on errors with minimal prompting" },
        { id: "u5", text: "Get help composing a shell command from the terminal" }
      ],
      choices: [
        { id: "inline", text: "Inline suggestions" },
        { id: "chat", text: "Copilot Chat" },
        { id: "edits", text: "Copilot Edits" },
        { id: "agent", text: "Agent mode" },
        { id: "cli", text: "GitHub Copilot CLI" },
        { id: "spark", text: "Pull request summaries" }
      ],
      answer: { u1: "inline", u2: "chat", u3: "edits", u4: "agent", u5: "cli" },
      rationale: "Inline suggestions complete code as you type. Chat answers questions and explains code. Copilot Edits applies a described change across files you select and shows diffs to accept or reject. Agent mode works more autonomously, planning steps, editing, and running tools. Copilot CLI brings Copilot to the terminal. Pull request summaries describe a PR and do not fit any of these."
    },
    gh300Question("f03","features","Which command installs the current GitHub Copilot CLI?",["npm install -g @github/copilot","gh extension install github/gh-copilot","pip install github-copilot-cli","apt install copilot-cli"],0,"The current Copilot CLI is distributed as the @github/copilot npm package, and you then sign in to use it. The older GitHub CLI extension was a different, earlier tool, and the pip and apt packages named in the other choices are not the official installation route."),
    gh300Question("f04","features","A developer wants a script to run a single Copilot CLI prompt and print the result without opening an interactive session. Which approach fits?",["Pass the prompt on the command line by using programmatic (prompt) mode","Start an interactive session and type the prompt by hand","Open Copilot Chat in the IDE and copy the answer","Use Copilot Edits with a working set"],0,"The CLI supports non-interactive prompt mode for scripting a single request. An interactive session needs a person, and IDE features are not available to a shell script."),
    gh300Question("f05","features","A team wants Copilot's agent mode to read issues from their tracker and query a database through a standard integration instead of copy-pasting data. What should they configure?",["Model Context Protocol (MCP) servers for those tools","A longer system prompt describing the tracker","Copilot content exclusions for the database","Pull request summaries"],0,"MCP is the standard way to connect agent mode to external tools and data sources. A longer prompt cannot give the agent live access, and content exclusions restrict context rather than adding it."),
    gh300Question("f06","features","During a long agent session, the main conversation fills with unrelated file exploration, and answers degrade. Which approach best keeps the main context focused?",["Delegate the research subtask to a sub-agent and bring back only its result","Paste the whole repository into the chat","Keep adding files to the same session","Switch off all context references"],0,"Sub-agents work in their own context and return a concise result, which keeps the main session focused. Adding more material to the same conversation makes context pressure worse."),
    gh300Question("f07","features","A team wants Copilot code review and Copilot Chat to follow the same repository-wide standards, such as flagging missing tests. Where should they define those standards?",["A repository custom instructions file such as .github/copilot-instructions.md","A comment at the top of each source file","Each reviewer's personal chat history","The repository README only"],0,"Repository custom instructions give Copilot standing guidance, including review standards, for everyone using the repository. Path-specific instruction files can narrow rules to parts of the codebase. Comments and chat history are not shared, enforced sources."),
    gh300Question("f08","features","Developers keep retyping the same long prompt to generate tests in the team's preferred style. Which feature lets them reuse it consistently?",["A prompt file stored in the repository and invoked from chat","A longer custom instruction applied to every request","A pull request template","A content exclusion rule"],0,"Prompt files package a reusable prompt that anyone can invoke on demand. Custom instructions apply to every request, so using one for an occasional task adds noise, and the other choices do not store prompts."),
    gh300Question("f09","features","A security team needs a record of when Copilot seats were assigned and when Copilot policies were changed in the organization. Where should they look?",["The organization audit log","The repository commit history","The IDE output panel on each developer machine","Copilot Chat history"],0,"Audit log events record administrative actions, including Copilot configuration and seat changes. Commit history and local logs do not capture organization-level administration."),
    gh300Question("f10","features","The IT team wants to assign Copilot seats automatically when employees join a group, without using the web interface. What should they use?",["The GitHub REST API endpoints for managing Copilot seats","A pull request summary workflow","A prompt file","An IDE extension setting"],0,"The REST API can add and remove Copilot seats programmatically, which fits automated onboarding. The other options do not manage subscriptions."),
    {
      id: "f11", domain: "features", type: "yesno", label: "HOTSPOT",
      prompt: "You are evaluating Copilot features for a team.",
      options: [
        { id: "s1", text: "Copilot can generate a description for a pull request." },
        { id: "s2", text: "Copilot Spaces let you group context such as files and documentation so answers are grounded in it." },
        { id: "s3", text: "A Copilot code review can replace a required human approval." }
      ],
      answer: { s1: "yes", s2: "yes", s3: "no" },
      rationale: "Box 1: Yes. Pull request summaries are a Copilot feature. Box 2: Yes. Spaces organize relevant material as context for chat. Box 3: No. Copilot code review leaves comments as an additional reviewer; it does not satisfy a branch rule that requires human approval."
    },

    // Understand GitHub Copilot data and architecture: 5/40 = 12.5% (official 10-15%).
    gh300Order("a01","architecture","Arrange the stages of a Copilot code suggestion from keystroke to display.",["The IDE gathers context and builds a prompt","The request goes to the Copilot proxy, which applies filtering","The language model generates a completion","Post-processing checks, such as public-code matching, are applied","The suggestion is shown in the editor"],[0,1,2,3,4],"Context is collected and turned into a prompt first. The proxy filters the request before it reaches the model, and the model's output is checked again before the editor displays it."),
    gh300Question("a02","architecture","Where does the filter that blocks suggestions matching public code take effect in the suggestion lifecycle?",["After the model responds, during post-processing","Before the editor collects any context","Inside the developer's keyboard driver","Only when the developer commits the code"],0,"The check compares generated output with known public code, so it can only run after the model has produced a completion and before the suggestion is shown."),
    gh300Question("a03","architecture","When generating an inline suggestion, what context does Copilot primarily use?",["Code around the cursor and relevant snippets from other open files","The full contents of every repository the developer can access","Every prompt the developer has ever written in any tool","Only the single line being typed"],0,"Inline suggestions are built from nearby code plus relevant context, such as open files. It is not a scan of all repositories, and a single line gives too little signal."),
    gh300Question("a04","architecture","An organization is concerned that its proprietary code will be used to train GitHub's foundation models. What is true for Copilot Business and Copilot Enterprise?",["Prompts, suggestions, and code context are not used to train the foundation models by default","All prompts are used to train the models unless a developer opts out","Only code in public repositories is processed","Code is stored permanently in the model weights"],0,"Business and Enterprise plans are designed so customer prompts and suggestions are not used to train the underlying models. Treating all prompts as training data, or as stored in model weights, is not how these plans work."),
    {
      id: "a05", domain: "architecture", type: "yesno", label: "HOTSPOT",
      prompt: "You are explaining Copilot's limitations to a new team.",
      options: [
        { id: "s1", text: "Large language models have a limited context window, so Copilot may not see all relevant code." },
        { id: "s2", text: "Copilot may be unaware of code that is not included in the context it is given." },
        { id: "s3", text: "Copilot verifies each suggestion against official documentation before showing it." }
      ],
      answer: { s1: "yes", s2: "yes", s3: "no" },
      rationale: "Box 1: Yes. Context windows limit how much input can be used. Box 2: Yes. Code outside the supplied context is invisible to the model. Box 3: No. Copilot does not fact-check output against documentation, so developers must validate suggestions."
    },

    // Apply prompt engineering and context crafting: 5/40 = 12.5% (official 10-15%).
    gh300Question("p01","prompting","A developer gives Copilot Chat two examples of an input record and the exact JSON they want back, then asks it to convert a third record. Which prompting technique is this?",["Few-shot prompting","Zero-shot prompting","Chain pruning","Temperature tuning"],0,"Providing examples of the desired pattern is few-shot prompting. Zero-shot gives only an instruction with no examples."),
    gh300Question("p02","prompting","A prompt reads 'fix this'. Which rewrite is most likely to improve the result?",["State the language and framework, the failing behavior, the expected behavior, and any constraints","Add 'please' and 'urgent' to the same prompt","Repeat the same prompt five times","Remove the code selection so the model has more freedom"],0,"Clear goals, relevant technical context, and constraints give the model what it needs. Politeness, repetition, or removing context does not make the request more specific."),
    gh300Question("p03","prompting","A developer wants Copilot Chat to answer using a specific file that is not currently open. What should they do?",["Add the file to the chat as context by using a context reference such as #file","Rename the file so it matches the question","Close every other editor tab","Describe the file from memory in one word"],0,"Explicit context references tell chat which files to use. Closing tabs or renaming does not supply the file's contents."),
    gh300Question("p04","prompting","Copilot's inline suggestions are off-topic in a new file. Which two actions most improve them?",["Write a descriptive comment or function signature that states the intent","Open related files that contain the conventions to follow","Delete all comments so the model cannot be confused","Keep the file empty and wait longer"],[0,1],"Suggestions depend on nearby intent and available context. A clear comment or signature states the goal, and open related files supply patterns to follow."),
    gh300Question("p05","prompting","A developer finishes a debugging conversation and now wants help with an unrelated feature in the same chat thread, but answers keep referencing the earlier bug. What is the best fix?",["Start a new chat thread so earlier history does not influence the answer","Ask the same question again in capital letters","Add more detail about the old bug","Disable inline suggestions"],0,"Chat uses earlier turns as context, so stale history can bias later answers. Starting a new thread gives the new task a clean context."),

    // Improve developer productivity with GitHub Copilot: 6/40 = 15% (official 10-15%).
    gh300Question("d01","productivity","A team inherits an undocumented legacy module with no tests. What is the most effective use of Copilot?",["Ask it to explain the code, generate characterization tests, then refactor in small verified steps","Ask it to rewrite the whole module in one request and merge the result","Ask it to delete code that looks unused","Use it only for formatting"],0,"Explanation builds understanding, tests lock in current behavior, and small steps keep changes verifiable. A single large rewrite is hard to validate."),
    gh300Question("d02","productivity","Which two practices produce more useful unit tests with Copilot?",["Ask for edge cases such as empty, null, and boundary values","Review that the generated assertions actually check behavior","Accept tests that only call the function without assertions","Avoid running the tests because Copilot wrote them"],[0,1],"Edge-case prompts improve coverage, and reviewing assertions confirms the tests can fail for the right reason. Tests that never assert, or are never run, give false confidence."),
    gh300Question("d03","productivity","A developer wants Copilot to generate documentation comments for a selected function. Which chat command is designed for this?",["/doc","/tests","/fix","/new"],0,"/doc generates documentation for the selection. /tests creates tests, /fix proposes a fix for a problem, and /new scaffolds a new project or file."),
    gh300Question("d04","productivity","A developer needs realistic records to test a new database table. What is the most responsible approach?",["Ask Copilot to generate synthetic sample data that matches the schema","Copy a production export and edit a few names","Use one repeated row to avoid variation","Ask Copilot to guess real customer details"],0,"Synthetic data fits the schema without exposing real people. Production data creates privacy risk, and repeated rows do not exercise realistic cases."),
    gh300Question("d05","productivity","A developer wants help finding injection vulnerabilities in a data-access layer. Which approach is best?",["Ask Copilot to review the code for security issues, then confirm findings with security tooling and review","Trust Copilot's answer as the final security audit","Ask for a shorter function and skip review","Remove the data-access layer"],0,"Copilot can highlight likely problems and propose fixes, but its output is not a complete audit. Confirming with dedicated security tools and human review is the reliable path."),
    gh300Question("d06","productivity","A report endpoint is slow. How should a developer use Copilot to improve performance responsibly?",["Share the slow function and measurements, ask for optimizations, and benchmark the result","Ask for the fastest possible code with no context","Accept any change that looks shorter","Ask Copilot to guess the bottleneck without profiling"],0,"Measurements give Copilot and the developer an objective target, and benchmarking confirms any gain. Shorter code is not necessarily faster."),

    // Configure privacy, content exclusions, and safeguards: 6/40 = 15% (official 10-15%).
    gh300Question("c01","privacy","An organization owner wants the same content exclusion applied to every repository in the organization. Where should it be configured?",["In the organization's Copilot content exclusion settings","Separately by each developer in their IDE","In a repository README","In the commit message of each change"],0,"Content exclusions can be set at repository, organization, and enterprise levels by people with the right administrative access. Organization-level settings apply broadly without relying on individual developers."),
    gh300Question("c02","privacy","What is the effect of excluding a file with content exclusion?",["Copilot does not offer suggestions in that file, and its content is not used as context for suggestions elsewhere","Copilot deletes the file from the repository","Only the file's comments are hidden from Copilot","Copilot still uses it as context but marks suggestions"],0,"An excluded file is neither a place where suggestions appear nor a source of context for other files. Exclusion does not modify the repository or partially hide content."),
    gh300Question("c03","privacy","An organization on Copilot Business wants to reduce the chance of developers receiving suggestions that match public code. What should the owner do?",["Set the suggestions-matching-public-code policy to blocked","Ask developers to search GitHub manually for every suggestion","Disable the organization's audit log","Remove content exclusions"],0,"The public code matching setting controls whether suggestions that match public code are allowed or blocked. Manual searching does not scale, and unrelated settings do not affect matching."),
    gh300Question("c04","privacy","Who is responsible for ensuring that code accepted from Copilot is appropriate to use?",["The developer and organization using the output, who should review it","GitHub alone","The language model alone","Nobody, because suggestions are always original"],0,"Suggestions are not guaranteed to be original or correct, so the people and organizations that accept them remain responsible for review and compliance."),
    gh300Question("c05","privacy","Suggestions have stopped in one source file, while other files in the same repository work normally. What should be checked first?",["Whether a content exclusion applies to that file's path","Whether the developer's keyboard layout changed","Whether the repository has too many branches","Whether Copilot has been uninstalled from the operating system"],0,"A problem confined to one file points to a path-based setting such as a content exclusion. Problems with licensing or installation would affect every file."),
    gh300Question("c06","privacy","Copilot suggestions are not appearing for any member of an organization. Which two checks should an administrator make first?",["Confirm seats are assigned and the relevant Copilot policies are enabled","Confirm developers are signed in and their network or proxy allows Copilot traffic","Rename the main branch","Remove content exclusions from unrelated repositories"],[0,1],"When the failure is organization-wide, check entitlement and policy, then authentication and connectivity. Branch names and unrelated exclusions do not explain a widespread outage.")
  ]
};
