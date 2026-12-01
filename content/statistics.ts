import type { Course } from "@/lib/types";

export const statistics: Course = {
  slug: "statistics",
  title: "Statistics for Data",
  glyph: "σ",
  category: "Data & Databases",
  level: "Beginner",
  blurb:
    "Describe data honestly, quantify uncertainty, and stop reading noise as signal.",
  description:
    "Summary statistics and distributions, sampling and the central limit theorem, hypothesis tests with an honest reading of p-values, and the difference between correlation, regression and causation.",
  tags: ["statistics", "data", "analysis", "experiments"],
  outcomes: [
    "Summarise a dataset with the right centre and spread, and spot outliers",
    "Explain sampling error and put a confidence interval around an estimate",
    "Interpret a p-value correctly and name the errors a test can make",
    "Separate correlation from causation and evaluate a simple regression",
  ],
  lessons: [
    {
      slug: "describing-data",
      title: "Centre, spread and shape",
      minutes: 17,
      summary: "Mean, median, standard deviation and what they hide.",
      content: `A single number never describes a dataset. You need **centre**, **spread** and **shape**.

~~~python
import statistics as stats

minutes = [12, 15, 15, 18, 20, 22, 24, 26, 31, 95]

print(stats.mean(minutes))            # 27.8
print(stats.median(minutes))          # 21.0
print(stats.pstdev(minutes))          # 23.04
print(max(minutes) - min(minutes))    # 83
~~~

## Mean versus median

The mean uses every value, so one extreme value drags it. The median splits the data in half and ignores magnitude.

Here the mean is 27.8 but 90% of the lessons are shorter than 26 minutes: the 95-minute outlier pulls it up. Report the median for skewed data — salaries, response times, session lengths — and say which you used.

## Spread

- **Range** — max − min; driven entirely by two values.
- **Variance** — mean squared distance from the mean; in squared units.
- **Standard deviation** — the square root, back in the original units.
- **IQR** — the middle 50% (Q3 − Q1); robust to outliers.
- **Coefficient of variation** — sd ÷ mean, for comparing spread across different scales.

~~~python
q1, q3 = stats.quantiles(minutes, n=4)[0], stats.quantiles(minutes, n=4)[2]
iqr = q3 - q1
print(q1, q3, iqr)                       # 15.0 26.0 11.0
print([m for m in minutes if m > q3 + 1.5 * iqr])   # [95]
~~~

The 1.5 × IQR rule is where a box plot's whiskers come from. An outlier is not automatically an error — it is a value worth explaining.

## Shape

- **Skew** — a long tail on one side. Income is right-skewed; a mean above the median is the tell.
- **Bimodal** — two peaks, often two populations mixed together (mobile and desktop sessions). A mean across both describes neither.
- **Heavy tails** — rare extreme events matter more than the standard deviation suggests.

Always plot before you summarise. A histogram or a box plot takes ten seconds and catches the mistakes that summary statistics hide.

## Percentiles

\`p50\` is the median, \`p95\` is the value 95% of observations fall below. Latency is always reported in percentiles, because the average hides the slow requests that make users leave.

~~~python
print(stats.quantiles(minutes, n=100)[94])   # p95
~~~

> If the mean and median disagree by a lot, the distribution is skewed and one number is misleading. Report both, or report the median and the IQR.

## What to notice

- The mean uses every value so one extreme observation drags it, while the median splits the data and ignores magnitude.
- Variance is measured in squared units and the standard deviation brings it back to the units you actually read.
- An outlier flagged by the 1.5 × IQR rule is a value worth explaining, not automatically an error.
- A bimodal distribution has a mean that describes neither peak, which is why you plot before summarising.

## Exercise

A dataset of 20 API response times contains one value of 30 seconds and the rest between 80 and 400 ms. Compute the mean, median, standard deviation and IQR, identify the outlier with the 1.5 × IQR rule, and write two sentences a colleague could act on — one using the mean and one using the median plus p95.`,
    },
    {
      slug: "sampling-and-clt",
      title: "Samples, standard error and confidence",
      minutes: 18,
      summary: "Why an estimate from 500 people can describe a million.",
      content: `A **population** is everyone you care about; a **sample** is who you measured. Statistics is the discipline of saying how wrong a sample might be.

## Sampling bias

A sample is only useful if it is representative:

- **Convenience sampling** — surveying your own users and concluding something about the market.
- **Survivorship bias** — studying successful companies to learn what makes companies succeed.
- **Non-response bias** — the people who answer differ from those who do not.
- **Selection by metric** — "users who completed onboarding love the product" ignores everyone who quit.

Random sampling from a complete frame is the only design that supports the maths below. No sample size fixes a biased sample.

## Sampling distribution

Take many samples of size n, compute the mean of each, and plot those means. That distribution has its own centre and spread:

- its mean equals the population mean (unbiased),
- its standard deviation is the **standard error**: σ / √n.

So quadrupling the sample halves the error. That square root is why large surveys are expensive.

## The central limit theorem

For reasonably large samples (n ≥ 30 is the usual rule of thumb, smaller if the population is already normal), the distribution of sample means is approximately normal — regardless of the population's shape. This is what lets us use z-scores and t-tests on data that is not itself normal.

It does not rescue heavy tails: if a rare event dominates the total, the mean of a small sample is unstable no matter what the theorem says.

## Confidence intervals

A 95% confidence interval is a range built so that, if you repeated the study many times, 95% of the intervals would contain the true value. It is *not* "a 95% chance the true value is in this interval" — the true value is fixed; the interval is what varies.

For a mean with a large sample:

~~~python
import math

n, mean, sd = 500, 42.0, 12.0
se = sd / math.sqrt(n)              # 0.5367
lo, hi = mean - 1.96 * se, mean + 1.96 * se
print(round(lo, 2), round(hi, 2))   # 40.95 43.05
~~~

Wider interval = less certainty. Report the interval, not just the point estimate; "42 minutes" and "42 minutes, 95% CI [41, 43]" are different claims.

## Proportions

For a share p from n observations, the standard error is √(p(1−p)/n). With 100 users and 8% conversion, the interval is roughly 4.7%–11.3% — wide enough that a 2-point "improvement" is noise.

> Ask how the sample was drawn before asking how large it was. Bias scales with the sample; variance shrinks with it.

## What to notice

- The standard error is σ / √n, so quadrupling the sample halves the error rather than quartering it.
- The central limit theorem makes the distribution of sample means roughly normal at moderate n, whatever shape the population has.
- A 95% interval means 95% of repeated intervals would contain the true value — not that this interval is 95% likely to.
- No sample size repairs a biased sample: bias scales with n, variance shrinks with it.

## Exercise

You survey 400 users and find an average session of 18 minutes with a standard deviation of 9. Compute the standard error and a 95% confidence interval, then explain what happens to the interval if you survey 1,600 users instead. Finally, describe two ways the sample could still be biased even with 1,600 responses.`,
    },
    {
      slug: "hypothesis-tests",
      title: "Hypothesis tests and p-values",
      minutes: 19,
      summary: "What a p-value means, what it does not, and the errors you can make.",
      content: `A hypothesis test asks: if there were no effect, how surprising would this data be?

- **H₀ (null)** — no difference, no relationship. The default you are trying to reject.
- **H₁ (alternative)** — the effect you are testing for.
- **p-value** — the probability of seeing data at least this extreme *if H₀ is true*.

It is not the probability that H₀ is true, and not the probability you are wrong. A p-value of 0.03 means "3% of the time, a world with no effect would produce data this extreme".

## The decision

Pick α before you look (0.05 is convention, not law). If p < α, reject H₀. That is all a test does — it never proves the alternative, and it never measures the size of the effect.

## Two errors

| | H₀ true | H₀ false |
| --- | --- | --- |
| Reject H₀ | Type I error (false positive), rate α | Correct |
| Fail to reject | Correct | Type II error (false negative), rate β |

Power is 1 − β: the chance of detecting an effect that is really there. Small samples have low power, which is why "no significant difference" often means "we could not tell".

Running twenty tests at α = 0.05 gives roughly a 64% chance of at least one false positive. Correct for multiple comparisons (Bonferroni: α / number of tests) or pre-register a single primary metric.

## Choosing a test

- **Two group means, roughly normal** → t-test (\`scipy.stats.ttest_ind\`).
- **Two proportions** → two-proportion z-test or chi-square.
- **Categories** → chi-square test of independence.
- **Paired before/after on the same subjects** → paired t-test.
- **Non-normal, small samples** → Mann-Whitney U.

## Effect size, not just significance

With enough data, a 0.1% difference becomes "significant". Report the difference and its interval:

~~~python
import math

a = [12.1, 11.8, 12.5, 11.9, 12.2]
b = [12.4, 12.5, 12.9, 12.3, 12.6]

diff = sum(b) / len(b) - sum(a) / len(a)
print(round(diff, 3))        # 0.46 minutes
~~~

Is 0.46 minutes worth shipping? That is a product question; the test only says the difference is unlikely to be zero.

> State the hypothesis, the test, the α and the effect size before you run anything. Deciding after you see the p-value is how noise becomes a roadmap.

## What to notice

- A p-value is the chance of data this extreme if H₀ were true, never the chance that H₀ is true.
- Type I error is a false positive at rate α, type II is a missed real effect, and power is 1 − β.
- Twenty tests at α = 0.05 give roughly a 64% chance of at least one false positive, which is what multiple-comparison correction is for.
- With enough data a meaningless difference becomes significant, so report the effect size and its interval alongside the p-value.

## Exercise

Two checkout variants convert 82/1000 and 97/1000 visitors. Compute the absolute and relative difference, state the hypothesis and the test you would use, and explain what a p-value of 0.24 would and would not tell you. Then say whether you would ship the variant and why.`,
    },
    {
      slug: "correlation-and-regression",
      title: "Correlation, regression and cause",
      minutes: 18,
      summary: "Measuring a relationship without overclaiming it.",
      content: `## Correlation

Pearson's r ranges from −1 to 1 and measures *linear* association:

~~~python
import math

x = [1, 2, 3, 4, 5]
y = [2, 4, 5, 4, 5]

n = len(x)
mx, my = sum(x) / n, sum(y) / n
cov = sum((a - mx) * (b - my) for a, b in zip(x, y)) / n
sx = math.sqrt(sum((a - mx) ** 2 for a in x) / n)
sy = math.sqrt(sum((b - my) ** 2 for b in y) / n)
print(round(cov / (sx * sy), 3))     # 0.775
~~~

r = 0 does not mean no relationship — a perfect U-shape has r ≈ 0. Plot first. Spearman's rank correlation catches monotonic relationships that are not linear, and is robust to outliers.

## Correlation is not causation

Three explanations for any correlation:

1. A causes B.
2. B causes A (users who spend more tend to churn — or churning users spend more first?).
3. A third variable causes both: ice-cream sales and drownings both rise in summer.

**Simpson's paradox** is the sharp version: a trend inside every subgroup can reverse when groups are pooled, because group sizes differ. Always check whether a grouping variable explains the effect.

The only reliable route to causation is a controlled experiment (randomised assignment) or a strong natural experiment with a defensible design.

## Linear regression

Fit \`y = a + bx\` by least squares:

~~~python
xs = [1, 2, 3, 4, 5]
ys = [2.1, 3.9, 6.2, 7.8, 10.1]

n = len(xs)
mx, my = sum(xs) / n, sum(ys) / n
b = sum((a - mx) * (c - my) for a, c in zip(xs, ys)) / sum((a - mx) ** 2 for a in xs)
a = my - b * mx
print(round(a, 2), round(b, 2))       # 0.07 1.99
~~~

The slope is the effect: one more unit of x is associated with b more units of y. **R²** is the fraction of variance explained — 0.9 means the line captures most of it, 0.1 means it barely helps.

## Checking the fit

- Plot residuals against predictions: a curve means the relationship is not linear.
- Residual spread should not grow with the prediction (heteroscedasticity).
- One outlier can dominate a small fit; refit without it and compare.
- Extrapolating beyond the observed range is guessing with a formula.

## Reading a regression table

Report the coefficient, its confidence interval and the sample size. A coefficient of 2.0 with CI [−0.5, 4.5] is not evidence of an effect, however impressive the point estimate looks.

> "Associated with" is the phrase to use unless you ran an experiment. Every causal claim from observational data needs an argument, not just a low p-value.

## What to notice

- r = 0 does not mean no relationship: a perfect U-shape has r ≈ 0, so plot before interpreting a coefficient.
- Every correlation has three explanations — A causes B, B causes A, or a third variable causes both.
- Simpson's paradox is a trend that reverses when groups of different sizes are pooled, so check the grouping variable.
- R² is the fraction of variance the line explains, and extrapolating past the observed range is guessing with a formula.

## Exercise

A dataset shows that users with more support tickets have higher retention. Write three possible explanations, name the confounder you would check first, and describe an experiment that could distinguish causation from correlation. Then explain what R² = 0.12 in a regression of retention on tickets would tell you.`,
    },
  ],
};
