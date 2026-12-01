import type { Course } from "@/lib/types";

export const linuxBash: Course = {
  slug: "linux-bash",
  title: "Linux & Bash",
  glyph: "sh",
  category: "Tools & Practice",
  level: "Beginner",
  blurb:
    "The command line where servers actually live, and the glue scripts that save hours.",
  description:
    "Every deployment, container and CI pipeline is a Linux shell underneath. This course covers navigation, permissions, processes, pipes and text processing, then writes real Bash scripts with error handling and arguments.",
  tags: ["linux", "shell", "devops", "automation"],
  outcomes: [
    "Navigate and inspect a Linux filesystem confidently",
    "Manage permissions, processes and services",
    "Combine commands with pipes, redirection and grep",
    "Write robust Bash scripts with arguments and error handling",
  ],
  lessons: [
    {
      slug: "filesystem",
      title: "The filesystem and navigation",
      minutes: 14,
      summary: "Paths, essential commands and finding anything.",
      content: `Linux presents everything as a file under a single root, \`/\`.

~~~
/          root
/bin       essential binaries
/etc       configuration
/home      user directories
/var       logs, databases, growing data
/tmp       temporary, cleared on reboot
/usr       installed software and libraries
~~~

## Navigation

~~~bash
pwd                 # where am I
ls -la              # list, including hidden files
cd /var/log
cd ..               # parent
cd ~                # home
cd -                # previous directory
~~~

Paths starting with \`/\` are absolute; everything else is relative to the current directory. \`.\` is here, \`..\` is up, \`~\` is home.

## Reading files

~~~bash
cat file.txt
less file.txt       # paged, q to quit
head -20 file.txt
tail -f app.log     # follow a growing log
wc -l file.txt      # line count
~~~

## Creating and moving

~~~bash
touch notes.md
mkdir -p projects/app/src
cp file.txt backup.txt
cp -r src/ src-backup/
mv old.txt new.txt
rm file.txt
rm -r folder/       # recursive, asks nothing
~~~

\`rm\` does not use a trash can. Check twice, especially with globs or variables.

## Finding things

~~~bash
find . -name "*.js" -not -path "*/node_modules/*"
find . -type f -size +10M
grep -rn "TODO" src/
which node
du -sh * | sort -h
df -h
~~~

\`find\` searches by attributes, \`grep\` searches contents. \`locate\` is faster but uses a cached index.

## Wildcards and quoting

~~~bash
ls *.txt         # any name ending in .txt
rm temp-?.log    # one character
echo "$HOME"     # variable, expanded
echo '$HOME'     # literal, single quotes prevent expansion
~~~

Double quotes expand variables but keep spaces together. Single quotes are literal. Learn the difference before writing scripts with paths containing spaces.

> When a command seems to do nothing, add \`-v\` (verbose) or echo the arguments first. Most shell bugs are quoting bugs.

## What to notice

- A path starting with \`/\` is absolute; everything else is relative to the current directory, where \`..\` is up and \`~\` is home.
- \`rm\` has no trash can — check the glob or variable it will expand to before pressing Enter.
- \`find\` searches by attributes and \`grep\` searches contents, which together cover most "where is it" questions.
- Double quotes expand variables and keep words together; single quotes are literal, and that difference decides whether a path with spaces works.

## Exercise

From your home directory, find every file larger than 1MB modified in the last week, list them sorted by size, and write the result to \`big-files.txt\`.`,
    },
    {
      slug: "permissions-and-processes",
      title: "Permissions, processes and services",
      minutes: 17,
      summary: "Who can do what, and what is currently running.",
      content: `## Permissions

~~~bash
ls -l
-rw-r--r--  1 ada  staff  1204 Nov 28 10:00 notes.md
drwxr-xr-x  4 ada  staff   128 Nov 27 18:22 projects
~~~

Ten characters: type, then permissions for owner, group and others. \`r\` read (4), \`w\` write (2), \`x\` execute (1).

~~~bash
chmod 644 notes.md      # rw-r--r--
chmod 755 deploy.sh     # rwxr-xr-x
chmod +x deploy.sh      # add execute for everyone
chown ada:staff notes.md
umask
~~~

\`600\` for private files (SSH keys), \`644\` for normal files, \`755\` for scripts and directories. A directory needs \`x\` to enter it.

Never run a script you have not read, and never \`chmod 777\` to "fix" a permission problem — it grants write access to everyone on the machine.

## Processes

~~~bash
ps aux | grep node
top        # or: htop
kill 1234
kill -9 1234        # last resort, no cleanup
pkill -f "node server.js"
jobs
bg
fg
~~~

\`ps\` shows a snapshot, \`top\` a live view. \`kill\` sends SIGTERM by default, which processes can handle gracefully; \`-9\` (SIGKILL) cannot be caught and skips cleanup.

## Services with systemd

~~~bash
sudo systemctl status nginx
sudo systemctl restart nginx
sudo systemctl enable nginx
journalctl -u nginx -f --since "10 min ago"
~~~

\`enable\` makes a service start on boot; \`status\` shows the last log lines and the exit code.

## Ports and networking

~~~bash
ss -tulpn | grep 3000
curl -I http://localhost:3000
ping -c 4 example.com
dig example.com
~~~

If a port is already in use, \`ss\` tells you which process owns it.

## Disk and memory

~~~bash
df -h            # filesystems
du -sh /var/log  # directory size
free -h          # memory and swap
~~~

A full disk is the most common cause of "the service suddenly stopped". Check \`df -h\` first.

> Prefer \`kill\` with the default signal and give the process a moment to shut down. \`kill -9\` on a database or a server mid-write is how data gets corrupted.

## What to notice

- Permissions are counted per owner, group and others with \`r\`=4, \`w\`=2, \`x\`=1, and a directory needs \`x\` before you can enter it.
- \`chmod 777\` gives every account on the machine write access, so it is never the fix for a permission error.
- \`kill\` sends SIGTERM, which a process can handle and clean up after; \`kill -9\` cannot be caught.
- Check \`df -h\` first when a service suddenly stops — a full disk is the most common cause.

## Exercise

Start a long-running process in the background, find its PID, check which port it listens on, then stop it gracefully and confirm the port is free.`,
    },
    {
      slug: "pipes-and-text",
      title: "Pipes, redirection and text processing",
      minutes: 18,
      summary: "Small tools, composed — the actual power of the shell.",
      content: `## Streams

Every process has three standard streams: stdin (0), stdout (1), stderr (2).

~~~bash
command > out.txt        # stdout to file (overwrite)
command >> out.txt       # append
command 2> err.txt       # stderr only
command > all.txt 2>&1   # both
command < input.txt      # stdin from file
command | wc -l          # stdout into another command
~~~

Discard output with \`/dev/null\`:

~~~bash
command > /dev/null 2>&1
~~~

## Pipes

The output of one command becomes the input of the next. Each tool does one thing well.

~~~bash
cat access.log | grep " 500 " | wc -l
~~~

## grep

~~~bash
grep -i "error" app.log          # case-insensitive
grep -rn "TODO" src/             # recursive, with line numbers
grep -v "INFO" app.log           # invert: exclude matches
grep -E "5[0-9]{2} " app.log     # extended regex
grep -c "error" app.log          # count matching lines
~~~

## cut, sort, uniq, awk, sed

~~~bash
cut -d',' -f2 data.csv | sort | uniq -c | sort -rn | head

awk '{ print $1, $4 }' access.log
awk -F',' '$3 > 100 { print $1 }' sales.csv

sed 's/localhost/127.0.0.1/g' config.txt
sed -n '10,20p' file.txt
~~~

\`uniq\` only removes adjacent duplicates, which is why \`sort\` comes first.

## jq for JSON

~~~bash
curl -s https://api.github.com/repos/vercel/next.js | jq '.stargazers_count'
jq -r '.[] | select(.level == "beginner") | .title' courses.json
~~~

## xargs

~~~bash
find . -name "*.log" -print0 | xargs -0 rm
echo "a b c" | xargs -n1 echo
~~~

\`-print0\` with \`xargs -0\` handles filenames with spaces safely.

## A real one-liner

Top ten IPs hitting your server:

~~~bash
awk '{ print $1 }' access.log | sort | uniq -c | sort -rn | head -10
~~~

Read it right to left: take the first column, sort, count duplicates, sort by count, take ten.

> Build pipelines one stage at a time and look at the output as you go. A five-command pipeline you assembled incrementally is debuggable; one you copied is not.

## What to notice

- \`>\` overwrites a file and \`>>\` appends; \`2>&1\` is what sends stderr to the same place as stdout.
- \`uniq\` only collapses adjacent duplicates, which is why \`sort\` must come first in the pipeline.
- \`find -print0\` piped to \`xargs -0\` is what makes filenames containing spaces safe.
- Build a pipeline one stage at a time and look at each output — a copied five-command pipeline is much harder to debug.

## Exercise

From a log file, produce the top five endpoints by request count and the number of requests that returned status 500 in the last hour.`,
    },
    {
      slug: "scripting",
      title: "Writing Bash scripts",
      minutes: 19,
      summary: "Arguments, strict mode, functions and safe automation.",
      content: `## The header that saves you

~~~bash
#!/usr/bin/env bash
set -euo pipefail
IFS=$'\\n\\t'
~~~

- \`-e\` exit on any failing command
- \`-u\` error on undefined variables
- \`-o pipefail\` a pipeline fails if any stage fails
- \`IFS\` avoids word-splitting surprises

Without these, a script continues happily after a failed step and deletes the wrong directory.

## Arguments and usage

~~~bash
#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "usage: $0 <source-dir> [--dry-run]" >&2
  exit 2
}

[[ $# -lt 1 ]] && usage

source_dir="$1"
dry_run=false
[[ "\${2:-}" == "--dry-run" ]] && dry_run=true

[[ -d "$source_dir" ]] || { echo "not a directory: $source_dir" >&2; exit 1; }
~~~

Always quote \`"$variable"\` — unquoted values with spaces become multiple arguments.

## Conditionals and tests

~~~bash
if [[ -f "$file" ]]; then
  echo "file exists"
elif [[ -d "$file" ]]; then
  echo "directory"
fi

[[ -z "$value" ]] && echo "empty"
[[ "$a" == "$b" ]] && echo "equal"
[[ "$count" -gt 10 ]] && echo "many"
~~~

Use \`[[ ]]\` (Bash) rather than \`[ ]\`; it handles spaces and patterns without surprises.

## Loops

~~~bash
for file in "$dir"/*.log; do
  [[ -e "$file" ]] || continue
  gzip "$file"
done

while read -r line; do
  echo "processing: $line"
done < input.txt
~~~

## Functions and traps

~~~bash
cleanup() {
  rm -rf "$tmpdir"
}
trap cleanup EXIT

backup() {
  local target="$1"
  local stamp
  stamp="$(date +%Y%m%d-%H%M%S)"
  tar -czf "backup-$stamp.tar.gz" "$target"
}

backup "$source_dir"
~~~

\`local\` keeps variables inside the function. \`trap ... EXIT\` guarantees cleanup on success, failure or Ctrl+C.

## Logging

~~~bash
log() {
  printf '%s [%s] %s\\n' "$(date -Iseconds)" "$1" "$2" >&2
}

log INFO "starting backup"
log ERROR "cannot read $source_dir"
~~~

Write logs to stderr so stdout stays clean for data.

> A script is production code. Test it with \`bash -n script.sh\` (syntax), \`shellcheck script.sh\` (bugs), and a dry-run mode before letting it touch anything real.

## What to notice

- \`set -euo pipefail\` fails the script on a failing command, an undefined variable and a failing pipeline stage.
- Quote every expansion as \`"$var"\`: an unquoted value containing a space silently becomes two arguments.
- \`[[ ]]\` handles empty strings and patterns safely, while the older \`[ ]\` does not.
- \`trap cleanup EXIT\` runs on success, failure and Ctrl+C, and \`local\` keeps a function's variables out of the global scope.

## Exercise

Write a script that takes a directory, compresses every file older than seven days into a dated archive, logs each action, supports \`--dry-run\`, and cleans up its temp files even when interrupted.`,
    },
  ],
};
