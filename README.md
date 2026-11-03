# FranchiseReady UZ

Final project for the Building AI course

## Summary

FranchiseReady UZ is an AI tool that estimates how ready a local Uzbek brand is to be franchised. It combines a short questionnaire with public data, gives the brand a readiness score from 0 to 100, explains what is holding it back, and suggests the next steps to prepare it for franchising.

## Background

More and more local brands in Uzbekistan open a second, third or tenth branch and start thinking about franchising. But growing through branches and growing through franchising are different things. A franchise only works when the business can be copied: standards are written down, the unit economics are clear, the brand is protected and new partners can be trained.

Problems this idea solves:

* **Owners don't know if they are ready.** Many brand owners want to sell franchises before their business has documented systems, which leads to failed franchisees and a damaged brand.
* **Assessment is slow and manual.** Today a consultant has to study each brand one by one before even saying whether franchising makes sense.
* **Franchisees can't compare local brands objectively.** People who want to buy a franchise often choose by popularity instead of by how well the system is built, and make expensive mistakes.

My personal motivation: I work in franchise strategy and run inFran, a team that prepares businesses for franchising and helps sell franchises. We are already building a database of Uzbek brands with two or more branches across all sectors. This database is a natural starting point for an AI tool that can screen brands quickly and consistently.

## How is it used?

**Users**

* **Brand owners (future franchisors)** who want to know whether their business can be franchised and what to fix first.
* **Future franchisees and investors** who want to compare brands before investing.
* **Franchise consultants** (for example the inFran team) who want to screen many brands at once and prepare for client meetings.

**Process**

1. The brand owner fills in a short online questionnaire in Uzbek, Russian or English: number of branches, years in operation, whether there is an operations manual, whether the trademark is registered, how staff are trained, and the typical profitability of one branch.
2. The system adds public information about the brand, such as the number and locations of its branches, online reviews and social media activity.
3. The model returns:
   * a **readiness score** from 0 to 100 and a category: *Ready*, *Almost ready* or *Not ready yet*;
   * the **factors that lower the score**, for example "no written standards" or "unregistered trademark";
   * **similar brands** that have already gone through franchising, as examples to learn from.
4. A consultant reviews the result with the owner and turns it into a preparation plan.

Typical situations: before a first consultation, when screening the whole brand database for potential clients, and when a franchisee is choosing between several offers.

## Data sources and AI methods

**Data**

* Our own database of Uzbek brands with two or more branches, collected by our team (all sectors).
* Questionnaire answers from brand owners, used only with their consent.
* Public data such as map listings, online reviews and social media pages, collected according to each platform's terms of use.
* Labels from experts: for past cases, consultants mark whether the brand successfully launched franchising. This is what the model learns from.

**AI methods (all covered in the Building AI course)**

| Task | Method | Why |
| --- | --- | --- |
| Readiness score (ready / not ready) | Logistic regression | Gives a probability, and its coefficients show which factors matter most, so the result can be explained to the owner |
| "Brands like yours" | k-nearest neighbors | Finds comparable brands and shows the path they took |
| Analysing reviews and descriptions | Bag of words and TF-IDF | Finds repeated complaints (such as inconsistent quality between branches) that signal weak standards |
| Estimating the investment for one franchise unit | Linear regression | Predicts the budget from sector, city and premises size |

Because the dataset will be small at first, the models will be checked with a train/test split and cross-validation to avoid overfitting.

**A simple sketch of the scoring step** (the numbers are toy values for illustration, not real data):

```python
import numpy as np
from sklearn.linear_model import LogisticRegression

# Features per brand:
# [branches, years_operating, has_operations_manual, trademark_registered, avg_review_score]
X_train = np.array([
    [12, 8, 1, 1, 4.6],
    [ 3, 2, 0, 0, 4.1],
    [ 7, 5, 1, 1, 4.4],
    [ 2, 1, 0, 1, 3.9],
    [15, 10, 1, 1, 4.7],
    [ 4, 3, 0, 0, 4.0],
    [ 9, 6, 1, 0, 4.3],
    [ 2, 4, 0, 0, 3.8],
])
# 1 = the brand successfully launched franchising, 0 = it did not
y_train = np.array([1, 0, 1, 0, 1, 0, 1, 0])

model = LogisticRegression()
model.fit(X_train, y_train)

# a new brand that fills in the questionnaire
new_brand = np.array([[5, 4, 1, 0, 4.2]])
score = model.predict_proba(new_brand)[0, 1] * 100
print("Franchise readiness score: %.0f / 100" % score)
```

## Challenges

* **Small dataset.** There are not yet many documented franchising cases in Uzbekistan, so early versions will rely on expert rules combined with simple, explainable models.
* **Self-reported data.** Owners may describe their business more optimistically than it really is. Public data and a consultant's review help to balance this.
* **The score is advice, not a guarantee.** It does not replace legal, financial or tax due diligence.
* **Privacy.** Financial details from owners must be stored securely and used only with their permission.
* **Bias.** Brands in Tashkent or brands that are active online may look "better" simply because there is more data about them. Results need to be checked for fairness across regions and sectors.

## What next?

* Run a pilot with inFran clients and collect real outcomes to train the model.
* Add the tool to the inFran website as a free self-check in Uzbek, Russian and English.
* Extend it for franchisees: recommend suitable franchises from a catalog based on budget, city and interests.
* Skills and help needed: a data scientist or Python developer, a lawyer who specialises in franchising, and partners such as business associations who can share anonymised data.

## Acknowledgments

* Inspired by the [Building AI](https://buildingai.elementsofai.com/) course by the University of Helsinki and MinnaLearn.
* Built on the open-source [scikit-learn](https://scikit-learn.org/) library (BSD licence).
* Based on the practical experience of the inFran team in preparing brands for franchising.
