import type { Course } from "@/lib/types";

export const php: Course = {
  slug: "php",
  title: "PHP",
  glyph: "php",
  category: "Programming Languages",
  level: "Beginner",
  blurb:
    "Still running most of the web — and far better than its 2005 reputation suggests.",
  description:
    "Modern PHP 8 is typed, fast and pleasant. This course covers the language, its array-centric data model, secure form and database handling, and the Composer ecosystem behind Laravel and WordPress.",
  tags: ["web", "backend", "laravel", "mysql"],
  outcomes: [
    "Run PHP locally and understand a request/response cycle",
    "Work fluently with arrays and string functions",
    "Handle forms and database queries without injection holes",
    "Manage dependencies and autoloading with Composer",
  ],
  lessons: [
    {
      slug: "getting-started",
      title: "Getting started with PHP",
      minutes: 12,
      summary: "The built-in server, syntax basics and how a request runs.",
      content: `PHP runs on the server and produces HTML. A request arrives, PHP executes, the response goes back — no long-running process required, which is why it is everywhere on cheap hosting.

## Run it

~~~bash
php -v
php -S localhost:8000
~~~

Save files in the current folder and open \`http://localhost:8000\`.

~~~php
<?php
declare(strict_types=1);

$name = "Ada";
echo "Hello, {$name}";
~~~

\`declare(strict_types=1)\` turns off silent type coercion for function arguments. Put it at the top of every file.

## Variables and types

Variables start with \`$\` and are not declared. Types exist and matter: \`int\`, \`float\`, \`string\`, \`bool\`, \`array\`, \`object\`, \`null\`.

~~~php
$count = 3;              // int
$price = 19.99;          // float
$title = 'PHP';          // single quotes: no interpolation
$ok = true;
$tags = ['web', 'backend'];

echo gettype($count);    // integer
var_dump($tags);         // detailed output, great for debugging
~~~

## Strings

~~~php
$name = "Ada";
echo "Hello, $name\\n";         // interpolation
echo 'Hello, $name\\n';        // literal: prints $name\\n
echo strlen($name);            // 3
echo strtoupper($name);        // ADA
echo str_contains($name, "d") ? "yes" : "no";
printf("%s scored %.1f", $name, 91.46);
~~~

## Mixing HTML

~~~php
<?php $items = ['milk', 'eggs']; ?>
<ul>
  <?php foreach ($items as $item): ?>
    <li><?= htmlspecialchars($item) ?></li>
  <?php endforeach; ?>
</ul>
~~~

\`<?= ?>\` is short for \`echo\`. Always escape user content with \`htmlspecialchars\` when printing into HTML.

## Arrays do everything

One type covers lists and maps:

~~~php
$list = ['a', 'b'];
$map = ['name' => 'Ada', 'role' => 'engineer'];
echo $map['name'];
$list[] = 'c';                 // append
count($list);                   // 3
array_keys($map);               // ['name', 'role']
~~~

> PHP's array is a hash map with insertion order. Learn \`array_map\`, \`array_filter\` and \`array_column\` and half of PHP becomes pleasant.

## What to notice

- \`declare(strict_types=1);\` must be the first statement in the file and it disables silent coercion for function arguments.
- Single quotes never interpolate; double quotes do. \`<?= ?>\` is shorthand for \`echo\`.
- An array is an ordered hash map: \`$list[] = 'c'\` appends, \`$map['name']\` reads a key, and \`count()\` works on both.

## Exercise

Write a page that loops over an array of products with name and price, prints a table with escaping, and shows the total at the bottom.`,
    },
    {
      slug: "arrays-and-functions",
      title: "Arrays, functions and types",
      minutes: 17,
      summary: "The functional array API and typed function signatures.",
      content: `## Typed functions

~~~php
declare(strict_types=1);

function total(array $prices): float
{
    return array_sum($prices);
}

function label(string $name, ?string $prefix = null): string
{
    return $prefix === null ? $name : "$prefix $name";
}

function add(int $a, int $b): int
{
    return $a + $b;
}
~~~

With strict types, \`add("2", "3")\` throws a \`TypeError\` instead of guessing. Use \`?type\` for nullable parameters and \`void\` for no return.

## Named arguments

~~~php
label(prefix: "Dr.", name: "Ada");
~~~

## Functional array operations

~~~php
$products = [
    ['name' => 'Keyboard', 'price' => 79.0],
    ['name' => 'Mouse', 'price' => 25.5],
];

$names = array_map(fn ($p) => $p['name'], $products);
$cheap = array_filter($products, fn ($p) => $p['price'] < 50);
$prices = array_column($products, 'price');

usort($products, fn ($a, $b) => $a['price'] <=> $b['price']);

$total = array_reduce(
    $products,
    fn (float $sum, array $p) => $sum + $p['price'],
    0.0
);
~~~

\`fn ($x) => ...\` is an arrow function that captures outer variables automatically. \`<=>\` is the spaceship operator: -1, 0 or 1.

## Destructuring and spread

~~~php
[$first, $second] = ['a', 'b'];
['name' => $name] = $product;

$merged = [...$defaults, ...$overrides];
~~~

## Useful built-ins

- \`implode(', ', $items)\` and \`explode(',', $text)\`
- \`array_key_exists($key, $array)\` and \`isset($array[$key])\`
- \`in_array($value, $list, true)\` — always pass \`true\` for strict comparison
- \`array_unique\`, \`array_slice\`, \`array_chunk\`
- \`number_format($value, 2)\`

> \`in_array("0", [false])\` is a real bug in loose mode. Pass \`true\` as the third argument and stop wondering.

## What to notice

- \`?string $prefix = null\` makes a parameter both nullable and optional; a declared return type is enforced under strict types.
- \`fn ($x) => ...\` captures outer variables automatically, while a full \`function () use ($x)\` closure must list them.
- \`in_array($value, $list, true)\` needs that third argument: loose comparison makes \`"0"\` equal \`false\`.
- \`usort\` sorts in place and returns a boolean — do not assign its result to a new array.

## Exercise

Given products with name, category and price, group them by category, compute each group total, and sort categories by total descending — without writing a single \`for\` loop.`,
    },
    {
      slug: "forms-and-databases",
      title: "Forms, sessions and PDO",
      minutes: 20,
      summary: "Handling user input safely and talking to MySQL without injection.",
      content: `## Reading a request

~~~php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    $errors = [];
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Enter a valid email address.';
    }
    if (strlen($password) < 8) {
        $errors[] = 'Password must be at least 8 characters.';
    }
}
~~~

Validate on the server, always. Client-side checks are a convenience, not a security control.

## Sessions

~~~php
session_start();
$_SESSION['user_id'] = $user['id'];
~~~

Session data lives on the server; the browser holds only an ID cookie. Regenerate the ID after login to prevent session fixation:

~~~php
session_regenerate_id(true);
~~~

## Database access with PDO

~~~php
$pdo = new PDO(
    'mysql:host=127.0.0.1;dbname=shop;charset=utf8mb4',
    $user,
    $pass,
    [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]
);
~~~

**Never** concatenate values into SQL. Use prepared statements with bound parameters:

~~~php
$stmt = $pdo->prepare('SELECT id, email FROM users WHERE email = :email');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();

$insert = $pdo->prepare(
    'INSERT INTO users (email, password_hash) VALUES (:email, :hash)'
);
$insert->execute([
    'email' => $email,
    'hash' => password_hash($password, PASSWORD_DEFAULT),
]);
~~~

Verify a login with \`password_verify($password, $user['password_hash'])\`. Never store plaintext passwords, and never use md5 or sha1.

## Escaping output

~~~php
function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}
~~~

~~~php
<p><?= e($user['email']) ?></p>
~~~

> The three rules that prevent most PHP vulnerabilities: prepared statements for SQL, \`htmlspecialchars\` for HTML output, and \`password_hash\` for passwords.

## What to notice

- Guard the POST branch with \`$_SERVER['REQUEST_METHOD']\` and validate every field on the server; browser validation is only convenience.
- Values never get concatenated into SQL: \`prepare()\` plus bound parameters is the boundary that stops injection.
- Store passwords with \`password_hash\` and check them with \`password_verify\`; call \`session_regenerate_id(true)\` right after login.
- Escape at output with \`htmlspecialchars\`, not at input, so the stored data stays exactly as the user typed it.

## Exercise

Build a small "notes" page: a form that inserts a note, a list that reads them back, and validation that rejects empty input. No string-concatenated SQL anywhere.`,
    },
    {
      slug: "composer-and-structure",
      title: "Composer and project structure",
      minutes: 15,
      summary: "Autoloading, dependencies and a layout that scales.",
      content: `## Composer

Composer resolves dependencies and generates an autoloader.

~~~bash
composer init
composer require monolog/monolog
composer require --dev phpunit/phpunit
composer dump-autoload
~~~

\`composer.json\` declares dependencies; \`composer.lock\` pins exact versions and belongs in version control.

~~~json
{
  "require": {
    "php": ">=8.2",
    "monolog/monolog": "^3.0"
  },
  "autoload": {
    "psr-4": { "App\\\\": "src/" }
  }
}
~~~

PSR-4 autoloading maps namespaces to directories: \`App\\Billing\\Invoice\` lives in \`src/Billing/Invoice.php\`.

~~~php
<?php
namespace App\\Billing;

final class Invoice
{
    public function __construct(
        public readonly int $id,
        public readonly int $cents,
    ) {}
}
~~~

Constructor property promotion plus \`readonly\` removes a whole layer of boilerplate.

## A layout that scales

~~~
public/index.php      front controller, the only web-accessible file
src/                  application code (App\\ namespace)
  Controller/
  Service/
  Repository/
tests/
vendor/               installed dependencies, never edited
composer.json
~~~

Point the web server's document root at \`public/\`. Everything else stays outside the web root — configuration, source and \`.env\` files must never be downloadable.

## Front controller

~~~php
<?php
require __DIR__ . '/../vendor/autoload.php';

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

match ($path) {
    '/', '/home' => require __DIR__ . '/../src/views/home.php',
    '/notes'     => (new App\\Controller\\NoteController())->index(),
    default      => http_response_code(404) . print('Not found'),
};
~~~

## Configuration

Keep secrets in \`.env\` (git-ignored) and read them through \`$_ENV\` or a library such as \`vlucas/phpdotenv\`. Never hard-code credentials, and never commit them.

> Frameworks like Laravel are mostly this structure plus conventions. Learning the structure first makes the framework legible.

## What to notice

- \`composer.json\` declares the constraint and \`composer.lock\` pins the exact version — commit the lock, never edit \`vendor/\`.
- PSR-4 maps the namespace to a folder: \`App\\Billing\\Invoice\` must live in \`src/Billing/Invoice.php\`.
- The document root points at \`public/\`, which is what keeps \`.env\`, source and configuration unreachable over HTTP.

## Exercise

Convert a folder of include-based scripts into a PSR-4 project with a \`public/index.php\` front controller, one controller class and Composer autoloading.`,
    },
  ],
};
