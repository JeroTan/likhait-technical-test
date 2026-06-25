import { afterEach, describe, expect, it, vi } from "vitest";
import { createCategory, fetchCategories } from "./api";

function mockFetch(response: unknown, ok = true) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok,
    json: vi.fn().mockResolvedValue(response),
  });

  vi.stubGlobal("fetch", fetchMock);

  return fetchMock;
}

describe("category API", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("fetches categories from the backend", async () => {
    const categories = [{ id: 1, name: "Food" }];
    const fetchMock = mockFetch(categories);

    await expect(fetchCategories()).resolves.toEqual(categories);
    expect(fetchMock).toHaveBeenCalledWith("http://localhost:3000/api/categories");
  });

  it("creates a category with the backend JSON shape", async () => {
    const category = { name: "hidden_corruption_expenses" };
    const fetchMock = mockFetch(category);

    await expect(createCategory(category)).resolves.toEqual(category);
    expect(fetchMock).toHaveBeenCalledWith("http://localhost:3000/api/categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ category }),
    });
  });

  it("throws when category creation fails", async () => {
    mockFetch({ errors: ["Name has already been taken"] }, false);

    await expect(createCategory({ name: "Food" })).rejects.toThrow(
      "Failed to create category",
    );
  });
});
