import { isAxiosError } from "axios";
import { PAGE_SIZE } from "@/constants";
import type { TestimonialsApiResponse } from "@/interfaces";
import { baseAPI } from "..";

export const listReviewsAPI = async (page: number) => {
  try {
    return await baseAPI<TestimonialsApiResponse>(
      "GET",
      `/review/list?sort=rating_high&page=${page}&per_page=${PAGE_SIZE}`,
    );
  } catch (error) {
    if (
      isAxiosError(error) &&
      error.response?.status === 403 &&
      error.response.data?.status === "error" &&
      error.response.data?.message === "Reviews are currently disabled."
    ) {
      // A disabled feature is distinct from an empty list of reviews.
      return null;
    }
    throw error;
  }
};
