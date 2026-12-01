import type { Course } from "@/lib/types";

export const ruby: Course = {
  slug: "ruby",
  title: "Ruby",
  glyph: "rb",
  category: "Programming Languages",
  level: "Beginner",
  blurb:
    "An expressive, object-oriented language built for programmer happiness — and Rails.",
  description:
    "In Ruby everything is an object, blocks are everywhere, and code reads close to English. It is the language of Rails, of scripting, and of a community that prizes convention over configuration. Start with the object model and the enumerable methods; they carry most Ruby code.",
  tags: ["web", "rails", "scripting", "oop"],
  outcomes: [
    "Write and run Ruby scripts and use irb for exploration",
    "Use blocks, symbols and enumerable methods idiomatically",
    "Design classes with modules and clear responsibilities",
    "Understand gems, Bundler and the Rails project shape",
  ],
  lessons: [
    {
      slug: "getting-started",
      title: "Getting started with Ruby",
      minutes: 12,
      summary: "Install, run, and the object model behind every value.",
      content: `Ruby is dynamically typed and fully object-oriented: even \`nil\` is an object, and every operation is a method call.

## Install and run

~~~bash
ruby -v
ruby -e 'puts "Hello, Ruby"'
irb            # interactive console
ruby app.rb
~~~

~~~ruby
name = "Ada"
puts "Hello, #{name}!"     # interpolation only works with double quotes
~~~

## Everything is an object

~~~ruby
5.class              # Integer
"text".class         # String
nil.class            # NilClass
true.class           # TrueClass

5.even?              # true
"ruby".upcase        # "RUBY"
[1, 2, 3].sum        # 6
~~~

Methods that end in \`?\` return a boolean by convention; methods ending in \`!\` mutate the receiver (\`sort!\` versus \`sort\`).

## Variables and naming

~~~ruby
name = "Ada"          # local
@count = 0            # instance variable
@@total = 0           # class variable (rarely needed)
MAX_RETRIES = 3       # constant
~~~

\`snake_case\` for methods and variables, \`CamelCase\` for classes, \`SCREAMING_SNAKE\` for constants.

## Strings and symbols

~~~ruby
first = "Ada"
last = "Lovelace"
full = "#{first} #{last}"
full.length
full.include?("Ada")
full.split(" ").first
full.reverse

status = :active     # symbol: an immutable, interned name
~~~

Symbols are used for keys and identifiers because they are cheap to compare and cannot be changed.

## Arrays and hashes

~~~ruby
list = [3, 1, 4]
list << 1              # append
list.sort              # new array
list.sort!             # in place

person = { name: "Ada", age: 36 }   # symbol keys
person[:name]          # "Ada"
person.fetch(:email, "none")
person[:role] = "engineer"
~~~

## Nil is not false

Only \`nil\` and \`false\` are falsy. \`0\` and \`""\` are truthy, which is the opposite of JavaScript and Python.

~~~ruby
if 0
  puts "0 is truthy in Ruby"
end
~~~

> Prefer \`fetch\` over \`[]\` for hashes when a missing key is a bug. It raises immediately instead of returning \`nil\` three methods later.

## What to notice

- Only \`nil\` and \`false\` are falsy — \`0\` and \`""\` are truthy, the opposite of Python and JavaScript.
- A trailing \`?\` marks a predicate and \`!\` marks the mutating variant: \`sort\` returns a new array, \`sort!\` changes the receiver.
- Symbols such as \`:active\` are immutable interned names, which is why they are the usual hash keys.
- \`person.fetch(:email, "none")\` states what a missing key means; \`person[:email]\` hides it as \`nil\`.

## Exercise

Write a script that takes a sentence, prints the word count, the longest word and the words sorted by length. Run it with both a hard-coded string and \`ARGV[0]\`.`,
    },
    {
      slug: "blocks-and-enumerables",
      title: "Blocks and Enumerable",
      minutes: 18,
      summary: "The idiom that makes Ruby code read like prose.",
      content: `## Blocks

A block is a chunk of code passed to a method. It is how Ruby does iteration, callbacks and resource management.

~~~ruby
[1, 2, 3].each { |n| puts n * 2 }

[1, 2, 3].each do |n|
  puts n * 2
end
~~~

\`{\\n}\` binds tightly and fits on one line; \`do ... end\` binds to the outermost call and suits multi-line blocks.

## yield and block_given?

~~~ruby
def with_timing
  start = Process.clock_gettime(Process::CLOCK_MONOTONIC)
  result = yield
  elapsed = Process.clock_gettime(Process::CLOCK_MONOTONIC) - start
  puts "took #{elapsed.round(3)}s"
  result
end

with_timing { sleep 0.2 }
~~~

Blocks can also be captured as explicit procs: \`def run(&block); block.call; end\`.

## Enumerable

Include \`Enumerable\` and define \`each\`, and you get dozens of methods for free.

~~~ruby
numbers = [1, 2, 3, 4, 5, 6]

numbers.select(&:even?)         # [2, 4, 6]
numbers.reject(&:even?)         # [1, 3, 5]
numbers.map { |n| n * n }       # [1, 4, 9, 16, 25, 36]
numbers.reduce(0) { |sum, n| sum + n }   # 21
numbers.partition(&:even?)      # [[2,4,6], [1,3,5]]
numbers.group_by { |n| n % 3 }  # {1=>[1,4], 2=>[2,5], 0=>[3,6]}
numbers.each_slice(2).to_a      # [[1,2],[3,4],[5,6]]
numbers.sum
numbers.minmax
~~~

\`&:even?\` converts the symbol to a block — short for \`{ |n| n.even? }\`.

## Chaining lazily

~~~ruby
(1..Float::INFINITY)
  .lazy
  .select(&:even?)
  .map { |n| n * n }
  .first(5)
  # [4, 16, 36, 64, 100]
~~~

\`.lazy\` prevents building intermediate arrays for large or infinite sequences.

## Each with index and hashes

~~~ruby
["a", "b"].each_with_index { |item, i| puts "#{i}: #{item}" }

scores = { ada: 91, grace: 95 }
scores.each { |name, score| puts "#{name} scored #{score}" }
scores.max_by { |_, score| score }   # [:grace, 95]
scores.transform_values { |s| s + 5 }
~~~

> If you are writing an index variable and a \`for\` loop, there is an Enumerable method that says what you mean. Reach for it.

## What to notice

- \`{ |n| ... }\` binds tightly to the nearest call, while \`do ... end\` binds to the outermost one — that is the only real difference.
- \`&:even?\` is shorthand for \`{ |n| n.even? }\`, and it only works when the block just calls one method.
- \`select\`, \`map\` and \`reject\` return new arrays; \`each\` returns the original and exists for side effects.
- \`.lazy\` stops intermediate arrays from being built, which is what makes infinite ranges usable.

## Exercise

Given an array of hashes describing orders (customer, amount), produce a hash of total per customer, then print the top three customers formatted to two decimals.`,
    },
    {
      slug: "classes-and-modules",
      title: "Classes, modules and objects",
      minutes: 18,
      summary: "Encapsulation with attr_accessor, and mixins instead of multiple inheritance.",
      content: `## Classes

~~~ruby
class Account
  attr_reader :owner, :balance_cents

  def initialize(owner, opening_cents)
    raise ArgumentError, "negative opening balance" if opening_cents.negative?

    @owner = owner
    @balance_cents = opening_cents
  end

  def deposit(cents)
    raise ArgumentError, "must be positive" unless cents.positive?

    @balance_cents += cents
  end
end

account = Account.new("Ada", 4200)
account.deposit(100)
account.balance_cents   # 4300
~~~

\`attr_reader\` generates getters, \`attr_writer\` setters, \`attr_accessor\` both. Prefer the narrowest one.

## Class methods and self

~~~ruby
class Account
  def self.from_h(hash)
    new(hash[:owner], hash[:opening_cents])
  end
end

Account.from_h({ owner: "Ada", opening_cents: 100 })
~~~

## Modules

A module groups methods. Include it to add instance methods (a mixin), extend it to add class methods.

~~~ruby
module Auditable
  def audit(event)
    puts "[#{Time.now.iso8601}] #{self.class}: #{event}"
  end
end

class Account
  include Auditable
end
~~~

Modules provide namespacing too: \`Billing::Invoice\` avoids collisions.

## Equality and comparison

~~~ruby
class Money
  include Comparable
  attr_reader :cents

  def initialize(cents) = @cents = cents

  def <=>(other) = cents <=> other.cents
end

Money.new(100) < Money.new(200)   # true
~~~

\`Comparable\` gives \`<\`, \`>\`, \`between?\` and sorting from one method.

## Struct and Data

~~~ruby
Point = Data.define(:x, :y)
p = Point.new(x: 1, y: 2)
p.x          # 1
p.with(y: 5) # new immutable copy
~~~

For value objects, \`Data.define\` is shorter and immutable.

> Keep one reason to change per class. Ruby makes it easy to reopen classes, which makes it easy to lose track of where a method lives — grep before you extend.

## What to notice

- \`attr_reader\` exposes the getter only; \`attr_accessor\` also adds a setter that usually breaks encapsulation.
- Raising in \`initialize\` is how a constructor rejects invalid state, so \`new\` never returns a half-built object.
- \`include\` adds instance methods, \`extend\` adds class methods, and \`Comparable\` supplies \`<\`, \`>\` and sorting from one \`<=>\`.
- \`Data.define\` gives an immutable value object with \`with\` for changed copies — no boilerplate setter.

## Exercise

Build a \`Library\` class holding books, with \`check_out(isbn)\` that raises when unavailable and returns the due date, plus a \`Loanable\` module shared with a \`Magazine\` class.`,
    },
    {
      slug: "gems-and-rails",
      title: "Gems, Bundler and Rails",
      minutes: 16,
      summary: "Dependencies, and the shape of a Rails application.",
      content: `## Gems and Bundler

~~~bash
gem install rails
bundle init
bundle add rspec
bundle exec rspec
~~~

\`Gemfile\` declares dependencies, \`Gemfile.lock\` pins the resolved versions and goes into version control.

~~~ruby
source "https://rubygems.org"

ruby "3.3.0"

gem "rails", "~> 7.1"
gem "pg"

group :development, :test do
  gem "rspec-rails"
end
~~~

Always run commands through \`bundle exec\` so the locked versions are used.

## Rails: convention over configuration

~~~bash
rails new shop --database=postgresql
cd shop
bin/rails server
bin/rails generate model Product name:string price_cents:integer
bin/rails db:migrate
~~~

Layout:

~~~
app/models        domain objects, ActiveRecord
app/controllers   request handling
app/views         HTML templates (ERB)
config/routes.rb  URL to controller mapping
db/migrate        schema migrations
~~~

## Routing and a controller

~~~ruby
# config/routes.rb
Rails.application.routes.draw do
  resources :products, only: [:index, :show]
  root "home#index"
end
~~~

~~~ruby
class ProductsController < ApplicationController
  def index
    @products = Product.order(price_cents: :asc)
  end

  def show
    @product = Product.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    head :not_found
  end
end
~~~

## The model

~~~ruby
class Product < ApplicationRecord
  validates :name, presence: true
  validates :price_cents, numericality: { greater_than: 0 }

  scope :cheap, -> { where("price_cents < ?", 5000) }
end
~~~

\`Product.find\` raises; \`find_by\` returns \`nil\`. Use \`find_by\` when absence is normal.

## Migrations

~~~bash
bin/rails generate migration AddStockToProducts stock:integer
bin/rails db:migrate
~~~

Never edit the schema by hand in production. Migrations are reversible, reviewable history.

> Rails rewards following its conventions. Rename a model and let the framework infer the table, the route and the view path — fighting the defaults costs more than it saves.

## What to notice

- \`bundle exec\` runs against \`Gemfile.lock\`, so every machine and CI uses the same versions.
- \`Product.find\` raises when the row is missing; \`find_by\` returns \`nil\`. Choose the one that matches the situation.
- Schema changes go through migrations and \`bin/rails db:migrate\` — never edit the table by hand in production.

## Exercise

Generate a Rails app with a \`Note\` model (title, body), routes for index and create, a controller, and validations. Confirm a blank title is rejected.`,
    },
  ],
};
