import type { Course } from "@/lib/types";

export const projects: Course = {
  slug: "projects",
  title: "Ship a Project",
  glyph: "prj",
  category: "Web Development",
  level: "Intermediate",
  blurb:
    "Scope, build and publish something real — the step that turns lessons into a portfolio.",
  description:
    "A short, practical guide to finishing: choose a problem small enough to ship, plan the milestones, build with a repository that reads well, deploy it, and write the case study that makes an interviewer care.",
  tags: ["projects", "portfolio", "deployment", "practice"],
  outcomes: [
    "Scope a project small enough to finish in two weeks",
    "Break the build into milestones with a definition of done",
    "Publish a repository and a live URL you can defend in an interview",
    "Write a case study that explains the decisions, not just the features",
  ],
  lessons: [
    {
      slug: "scoping-a-project",
      title: "Scoping something finishable",
      minutes: 15,
      summary: "Why most projects die at 70%, and how to pick one that will not.",
      content: `The most common portfolio failure is not bad code — it is a project that never ships. Scope is the skill.

## Start from a problem you have

"I will build a social network" has no users, no constraints and no end. "I track which lessons I have finished in a spreadsheet and it is annoying" has a shape, a user, and a finish line.

A good first project:

- solves something you would use weekly,
- needs no proprietary data or paid API to demo,
- can be complete in 10–20 hours,
- shows one thing you want to be hired for.

## Cut to an MVP

Write every feature you want, then delete all but the ones needed for the core loop. The core loop is the single path a user must complete for the app to be useful.

~~~text
Idea: a reading list tracker
Core loop: add a book → mark it read → see the count update
Cut: accounts, sharing, ratings, import from Goodreads, dark mode
~~~

If the loop needs accounts, keep accounts — but local storage is a legitimate first version, and shipping beats authenticity.

## User stories with acceptance criteria

~~~text
As a reader
I want to mark a book as read
So that my progress reflects reality

Acceptance:
- the toggle persists after a reload
- the progress count updates immediately
- keyboard-only users can toggle it
~~~

Acceptance criteria are how you know the story is done. Without them, "done" is a feeling.

## Define out of scope, in writing

A \`SCOPE.md\` in the repository with two lists — "in this version" and "not in this version" — protects you from the feature that eats a weekend. It also gives you something to say in an interview: "I cut sharing because the core loop did not need it."

## Pick a stack you can already use

A project is not the place to learn three new frameworks. One new thing per project is a good rule: new domain, familiar stack.

## The two-week test

At the end of the first session you should have a running app with one real feature. If day one is spent on auth, Docker and a design system, the scope is wrong.

> Finished and small beats ambitious and abandoned. Recruiters cannot review a repository with four commits and a TODO list.

## What to notice

- A good first project solves something you would use weekly and can be finished in 10–20 hours.
- The core loop is the single path a user must complete for the app to be useful — everything else is a cut.
- Acceptance criteria are how you know a story is done; without them, "done" is a feeling.
- One new thing per project: a new domain on a stack you already know, not three frameworks at once.

## Exercise

Write a one-page scope for a project you would actually use: the problem, the core loop, five user stories with acceptance criteria, one "in this version" list and one "not in this version" list. Then estimate the hours for each in-scope feature and cut until the total is under 20.`,
    },
    {
      slug: "building-it",
      title: "Building it in milestones",
      minutes: 17,
      summary: "Repository, milestones, and commits that tell a story.",
      content: `## Set up the repository properly on day one

~~~bash
git init
printf 'node_modules\\n.env\\n.next\\n' > .gitignore
git add .gitignore
git commit -m "chore: ignore dependencies and env files"
~~~

Then a README with four lines and a screenshot placeholder. A repository that looks maintained from the first commit tends to stay maintained.

## Milestones, not a backlog

Three or four milestones, each ending in something demonstrable:

1. **Walking skeleton** — the app runs, one page renders, deploy pipeline works.
2. **Core loop** — the user can complete the main task, data persists.
3. **Polish** — empty states, errors, mobile layout, keyboard access.
4. **Publish** — README, live URL, case study.

A walking skeleton on day one is worth more than three days of architecture. Deploying early makes deployment a non-event instead of a crisis.

## Commit hygiene

Small commits with a message that says why:

~~~text
feat: persist reading list to localStorage
fix: keep the progress count in sync after delete
refactor: extract useReadingList hook
~~~

You do not need Conventional Commits, but you do need commits that a stranger can read in order and understand. Squashing a month into three commits hides the work; forty commits named "update" hides it too.

## Structure that scales a little

~~~text
src/
  components/     presentational, no data fetching
  features/       one folder per domain area
  lib/            pure helpers
  app/            routes
~~~

The rule that matters: **separate data access from rendering**. A component that fetches, transforms and renders is the component you cannot test or reuse.

## Test the parts that break

You do not need 100% coverage. Test:

- pure logic — parsing, totals, date maths,
- the core loop — one end-to-end path,
- the bug you just fixed — a regression test costs two minutes.

~~~python
def total_minutes(lessons):
    return sum(lesson["minutes"] for lesson in lessons)

assert total_minutes([{"minutes": 5}, {"minutes": 10}]) == 15
~~~

## Avoid the polish trap

Styling is the most tempting way to avoid the hard part. Build the ugly version of the core loop first; make it pretty in the polish milestone, not before.

## Keep a decisions log

A short \`DECISIONS.md\`: what you chose, what you rejected, why. Three lines per decision. It becomes the case study and it stops you re-litigating the same choice a week later.

> Work in a straight line: skeleton, loop, polish, publish. Every detour is a project that does not ship.

## What to notice

- A walking skeleton you can deploy on day one makes deployment a non-event instead of a crisis.
- Separate data access from rendering, or the component cannot be tested or reused.
- Test the pure logic, the core loop and the bug you just fixed — coverage of everything else is decoration.
- Styling is the most tempting way to avoid the hard part, so build the ugly loop first.

## Exercise

Take the scope from the previous lesson and write four milestones with a "done when" line for each. List the first three commits you would make, then describe the one thing you are most likely to spend too long on and how you will time-box it.`,
    },
    {
      slug: "shipping-and-writing-up",
      title: "Deploying and writing the case study",
      minutes: 16,
      summary: "A live URL, a README that sells, and a write-up that gets you interviews.",
      content: `## Deploy

Pick the platform your stack is built for and read its environment-variable docs before you start. The checklist:

- **Build from the repository**, not from your machine, so the deploy is reproducible.
- **Configuration in environment variables**, secrets in the platform's secret store — never in the repo.
- **A health check** or a known-good page you can hit after every deploy.
- **A custom domain**, if you have one; it reads as finished.
- **A 404 page and an error boundary**, so a broken URL does not look like a broken app.

Deploy at the start of the polish milestone, not the end. The first deployment always reveals two problems: an environment variable you forgot and a build step that only worked locally.

## The README

Six sections, in this order:

~~~markdown
# Reading List

One sentence: what it does and for whom.

![screenshot](docs/screenshot.png)

## Live demo
## What it does (3 bullets)
## How it is built (stack, one line each, why)
## Run it locally (3 commands)
## What I would do next
~~~

The screenshot is not optional. Most reviewers will not run your project; they will look at the image and the first paragraph.

## The case study

Two pages, no more. Answer:

1. **The problem** — who had it and why it mattered.
2. **The constraints** — time, stack, what you deliberately cut.
3. **The decisions** — three choices with the alternative you rejected. "I used SQLite because the dataset is single-user and I did not want an ops burden; Postgres would be right if it were multi-tenant."
4. **The hard part** — one bug or design problem and how you found it. This is the section interviewers read.
5. **What I would change** — honest, specific, and shows judgement.

Avoid feature lists. A reviewer can see the features; what they cannot see is how you think.

## The demo

A 90-second screen recording: the core loop, one edge case handled well, and the empty state. Record it once the app is stable; a demo that shows a real user journey is stronger than a feature tour.

## Talking about it

Prepare three sentences: what it is, the hardest decision, and what you would build next. That is the answer to "tell me about a project" — and the third part is where most candidates stop, which is why it is memorable.

> Shipping is the differentiator. A deployed, documented, small project beats an unfinished ambitious one every time — including in your own head.

## What to notice

- Deploy at the start of the polish milestone, because the first deploy always reveals a forgotten variable and a build step that only worked locally.
- The README needs a screenshot and a live URL, since most reviewers will look at the image rather than run the project.
- A case study earns attention with decisions and the alternatives you rejected, not with a feature list.
- The "hard part" section — one bug and how you found it — is the part interviewers actually read.

## Exercise

Deploy your project, then write the README with a screenshot and a live URL, and a one-page case study covering the problem, two decisions with rejected alternatives, the hardest bug and what you would change. Finally, record a 90-second demo and write the three-sentence version you would say in an interview.`,
    },
  ],
};
