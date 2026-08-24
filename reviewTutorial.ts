export const REVIEW_TUTORIAL_STORAGE_KEY = "face-to-love-review-tutorial-v1";
export const REVIEW_TUTORIAL_COMPLETE_VALUE = "complete";

export function shouldShowReviewTutorial(savedPreference: string | null) {
  return savedPreference !== REVIEW_TUTORIAL_COMPLETE_VALUE;
}

export function isReviewTutorialPreviewRequested(search: string) {
  return new URLSearchParams(search).get("tutorial") === "1";
}
