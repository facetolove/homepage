import { describe, expect, it } from "vitest";
import { isReviewTutorialPreviewRequested, REVIEW_TUTORIAL_COMPLETE_VALUE, shouldShowReviewTutorial } from "../client/src/lib/reviewTutorial";

describe("review tutorial preference", () => {
  it("shows the tutorial for a first-time or incomplete preference", () => {
    expect(shouldShowReviewTutorial(null)).toBe(true);
    expect(shouldShowReviewTutorial("skipped-before-completion")).toBe(true);
  });

  it("does not automatically reopen after a member completes the tutorial", () => {
    expect(shouldShowReviewTutorial(REVIEW_TUTORIAL_COMPLETE_VALUE)).toBe(false);
  });

  it("permits a deliberate tutorial preview without clearing a personal preference", () => {
    expect(isReviewTutorialPreviewRequested("?tutorial=1")).toBe(true);
    expect(isReviewTutorialPreviewRequested("?theme=night")).toBe(false);
  });
});
