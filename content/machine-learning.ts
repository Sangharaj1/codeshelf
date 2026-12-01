import type { Course } from "@/lib/types";

export const machineLearning: Course = {
  slug: "machine-learning",
  title: "Machine Learning Basics",
  glyph: "ml",
  category: "Data & Databases",
  level: "Intermediate",
  blurb:
    "Features, labels, loss and honest evaluation — machine learning without the hype.",
  description:
    "What a model actually does, how regression and classification differ, why overfitting is the central problem, and how to evaluate a model so the number you report means something.",
  tags: ["machine-learning", "models", "evaluation", "data"],
  outcomes: [
    "Frame a problem as supervised or unsupervised and define the label",
    "Explain loss, gradient descent and what training minimises",
    "Evaluate a classifier with precision, recall and a confusion matrix",
    "Detect overfitting, leakage and a missing baseline",
  ],
  lessons: [
    {
      slug: "what-ml-is",
      title: "Learning from examples",
      minutes: 16,
      summary: "Supervised, unsupervised, and the split that keeps you honest.",
      content: `Traditional code encodes rules: \`if amount > 10000 and country not in allowed: flag\`. Machine learning infers rules from examples, so it can handle inputs where nobody can write the rule.

## The kinds

- **Supervised** — labelled examples. Predict a price (regression) or a category (classification).
- **Unsupervised** — no labels. Cluster customers, reduce dimensions, find anomalies.
- **Reinforcement** — an agent acts and learns from reward. Different beast; mostly out of scope here.

## Features and labels

A **feature** is an input column; the **label** is what you predict. Most of the work is deciding what the features should be:

~~~text
predict churn:
  features: days_since_login, sessions_last_30d, plan, support_tickets
  label:    cancelled_within_30d (0/1)
~~~

The label must be measurable at prediction time, and the features must be available at prediction time. A feature like "cancellation reason" predicts churn perfectly and is useless in production because it only exists after the event.

## The split

~~~python
rows = list(range(1000))
train, test = rows[:800], rows[800:]
print(len(train), len(test))     # 800 200
~~~

Train on one part, evaluate on data the model has never seen. Evaluating on training data measures memorisation, not learning. With time-ordered data, split by time — train on the past, test on the future, never the reverse.

A **validation** set (or cross-validation) is used to tune choices; the test set is touched once, at the end. Every time you look at the test score and adjust, it becomes a training signal.

## A baseline first

Before any model, compute the trivial answer:

- classification: always predict the majority class — accuracy equals the base rate.
- regression: always predict the mean.

If the model cannot beat that, the problem is the features or the framing, not the algorithm. A "92% accurate" fraud model on a dataset with 8% fraud and a 92% base rate has learned nothing.

## What "learning" means

The model has parameters; training adjusts them to minimise a **loss** that measures how wrong the predictions are. That is it. Everything else — the architecture, the optimiser, the regularisation — is machinery for doing that well on data you have not seen.

> A model is a compressed guess about the world. It is only as good as the examples, and only trustworthy on inputs that resemble them.

## What to notice

- A feature has to exist at prediction time, or it quietly hands the answer to the model.
- Evaluating on the training rows measures memorisation; the test rows are the only honest estimate.
- With time-ordered data, train on the past and test on the future, never the reverse.
- A baseline comes first: a "92% accurate" fraud model on an 8% base rate has learned nothing.

## Exercise

Frame three problems as supervised or unsupervised and name the label for each: predicting next month's revenue, grouping users by behaviour, flagging duplicate support tickets. For the revenue problem, list three features that would be available before the prediction and one that would leak the answer.`,
    },
    {
      slug: "regression",
      title: "Regression and gradient descent",
      minutes: 18,
      summary: "Fitting a line by minimising squared error.",
      content: `Regression predicts a number: a price, a duration, a demand forecast.

## The model

For one feature: \`ŷ = w·x + b\`. For several, the same with a weight per feature. Training chooses w and b.

## The loss

Mean squared error:

~~~python
xs = [1, 2, 3, 4, 5]
ys = [2.0, 4.1, 5.8, 8.2, 9.9]

w, b = 1.0, 0.0
for step in range(2000):
    preds = [w * x + b for x in xs]
    errors = [p - y for p, y in zip(preds, ys)]
    mse = sum(e * e for e in errors) / len(errors)
    dw = 2 * sum(e * x for e, x in zip(errors, xs)) / len(xs)
    db = 2 * sum(errors) / len(errors)
    w -= 0.01 * dw
    b -= 0.01 * db

print(round(w, 2), round(b, 2), round(mse, 3))   # 1.97 0.03 0.021
~~~

Squaring punishes large errors more than small ones, which is usually what you want — but it also makes the fit sensitive to outliers. Mean absolute error is the alternative when outliers are legitimate.

## Gradient descent

The gradient points in the direction the loss increases; step the other way. The learning rate sets the step size:

- too small — training crawls,
- too large — the loss bounces or diverges,
- about right — the loss falls smoothly and flattens.

The loop above is batch gradient descent: every step uses all rows. **Stochastic** gradient descent uses one row or a small batch, which is noisier but far cheaper on large datasets — and that is what every deep-learning framework does.

## Closed form

For linear regression there is an exact solution (the normal equation), so gradient descent is unnecessary for a single layer. It matters because the same procedure trains models with no closed form.

## Regularisation

Adding a penalty on large weights keeps the model from chasing noise:

- **L2 (ridge)** — penalty ∝ w², shrinks weights smoothly.
- **L1 (lasso)** — penalty ∝ |w|, pushes some weights to exactly zero, so it selects features.

The strength is a hyperparameter, tuned on validation data — not on the test set.

## Reading the result

R² says how much variance the model explains; MAE and RMSE say how wrong a prediction is in real units. Report the units: "off by ₹4,200 on average" is a sentence a stakeholder can use; "R² = 0.71" is not.

> Fit the simplest model that beats the baseline. A straight line you can explain usually beats a black box you cannot.

## What to notice

- Squared error punishes large mistakes hardest, which is why it is sensitive to outliers while mean absolute error is not.
- The learning rate decides everything about the loop: too small crawls, too large makes the loss bounce or diverge.
- Batch descent uses every row per step, stochastic descent uses one row or a small batch, and that is what real frameworks do.
- L1 regularisation pushes some weights to exactly zero and selects features, while L2 shrinks them smoothly.

## Exercise

Implement gradient descent for a single feature, starting from w = 0, b = 0. Print the loss every 200 steps, then experiment with learning rates 0.001, 0.01 and 0.5 and describe what happens to the loss curve in each case. Explain why the loss stops improving.`,
    },
    {
      slug: "classification",
      title: "Classification and its metrics",
      minutes: 19,
      summary: "Thresholds, confusion matrices, precision and recall.",
      content: `Classification predicts a category. Most binary classifiers actually output a **probability**, and a threshold turns it into a decision.

~~~python
probs = [0.92, 0.81, 0.55, 0.42, 0.18, 0.07]
labels = [1, 1, 1, 0, 0, 0]
threshold = 0.5
preds = [1 if p >= threshold else 0 for p in probs]
print(preds)          # [1, 1, 1, 0, 0, 0]
~~~

## The confusion matrix

|  | Predicted positive | Predicted negative |
| --- | --- | --- |
| Actually positive | True positive | False negative |
| Actually negative | False positive | True negative |

Everything else is arithmetic on those four numbers:

- **Accuracy** = (TP + TN) / all — useless when classes are imbalanced.
- **Precision** = TP / (TP + FP) — of the ones you flagged, how many were real?
- **Recall** = TP / (TP + FN) — of the real ones, how many did you catch?
- **F1** = harmonic mean of precision and recall.

A spam filter wants high precision (never lose a real email). A cancer screen wants high recall (never miss a case). They trade off: lowering the threshold raises recall and lowers precision.

## Imbalanced classes

With 1% positives, predicting "negative" always gives 99% accuracy and zero usefulness. Look at precision, recall, F1 and the confusion matrix — and report the base rate next to the score.

Fixes: class weights, resampling, or choosing a decision threshold from the precision/recall curve based on the cost of each error.

## ROC and AUC

ROC plots true-positive rate against false-positive rate across every threshold. AUC is the probability that a random positive is ranked above a random negative — a measure of ranking quality, threshold-free.

With heavy imbalance, the **precision-recall curve** is more informative: a model can have a great AUC and still be useless at the precision you need.

## Logistic regression

Despite the name, it predicts a probability:

~~~python
import math

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

print(round(sigmoid(2.0), 3))     # 0.881
~~~

The model is \`sigmoid(w·x + b)\`; training minimises log loss over the labels. It is fast, interpretable, and a baseline every fancier model should beat.

## Evaluating properly

Use a held-out test set, report the confusion matrix and at least two metrics, and compare with the base rate. Then check the errors by hand: twenty misclassified rows teach you more than a 0.02 improvement in F1.

> Choose the metric from the cost of the mistakes, not from what the library prints first.

## What to notice

- Accuracy is useless under imbalance: with 1% positives, always predicting negative scores 99%.
- Precision asks how many of the flagged rows were real; recall asks how many of the real rows were caught.
- Lowering the threshold raises recall and lowers precision, so the threshold is a product decision.
- Pick the metric from the cost of each mistake, not from whichever one the library prints first.

## Exercise

A model flags fraudulent transactions. On 10,000 transactions, 100 are fraud; the model catches 70 and flags 240 legitimate ones. Build the confusion matrix, compute precision, recall, F1 and accuracy, and explain why accuracy looks excellent and is misleading. Then say which metric you would optimise and why.`,
    },
    {
      slug: "overfitting-and-evaluation",
      title: "Overfitting, leakage and honest evaluation",
      minutes: 19,
      summary: "Why the training score lies, and how to catch it.",
      content: `## The central trade-off

- **Underfitting** — the model is too simple; it misses the pattern in both training and test data.
- **Overfitting** — the model memorises the training data, including its noise, and fails on new data.

The tell is a gap: training error much lower than validation error. As model complexity grows, training error keeps falling while validation error falls, bottoms out, then rises. That U-shape is the whole of model selection.

## Fighting overfitting

1. **More data** — the only fix that always helps.
2. **Simpler model** — fewer features, fewer parameters, shallower trees.
3. **Regularisation** — L1/L2 penalties, tree depth limits, dropout.
4. **Early stopping** — stop when validation loss stops improving.
5. **Cross-validation** — k-fold gives a more stable estimate than one split.

## Cross-validation

~~~python
def folds(n, k=5):
    size = n // k
    for i in range(k):
        start, end = i * size, (i + 1) * size if i < k - 1 else n
        test = list(range(start, end))
        train = [j for j in range(n) if j not in test]
        yield train, test

for train, test in folds(100, 5):
    print(len(train), len(test))
~~~

Average the score across folds and report the spread. A model with 0.81 ± 0.02 is more trustworthy than one with 0.85 from a single lucky split. For time series, use forward-chaining folds instead of random ones.

## Leakage: the silent killer

A model that scores 0.99 in testing and fails in production has usually seen the answer:

- **Target leakage** — a feature derived from the label ("refund issued" predicting churn).
- **Preprocessing leakage** — scaling or imputing on the full dataset before splitting, so test statistics leak into training.
- **Temporal leakage** — training on data from after the prediction point.
- **Duplicate leakage** — the same entity appears in both train and test; deduplicate by user, not by row.

Rule: fit every transformation on the training fold only, then apply it to validation and test.

## Feature importance

Permutation importance is the honest default: shuffle one feature and measure how much the score drops. Impurity-based importance from trees overstates high-cardinality columns, and coefficient signs in correlated features can flip without meaning anything.

## Reporting

State the baseline, the metric and its uncertainty, the split strategy, and the date range of the data. "F1 0.78 ± 0.03 on a time-based split, versus 0.31 base rate" is a claim someone can audit. "97% accuracy" is not.

> Most impressive offline results are a data problem, not a modelling triumph. Look for leakage before you celebrate.

## What to notice

- The gap between training and validation error is the signal of overfitting, and the U-shaped validation curve is model selection.
- Cross-validation gives a mean and a spread, which is more trustworthy than one lucky split.
- A 0.99 offline score usually means leakage: a feature derived from the label, preprocessing on all rows, or the future in the training set.
- Fit every transformation on the training fold only, then apply the same one to validation and test.

## Exercise

Your model reports 0.98 AUC offline and performs near random in production. List five things you would check, in order, and for each say what evidence would confirm it. Then describe how you would rebuild the evaluation so the offline number predicted the production result.`,
    },
  ],
};
