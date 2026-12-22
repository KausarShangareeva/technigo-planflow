import copy from "../json/en.json";

type ReplacementValues = Record<string, string | number>;

/**
 * Replace placeholders in a string with values
 * Example: "Hello {name}" with {name: "World"} => "Hello World"
 */
function interpolate(template: string, values?: ReplacementValues): string {
  if (!values) return template;

  return template.replace(/\{(\w+)\}/g, (match, key) => {
    return values[key] !== undefined ? String(values[key]) : match;
  });
}

/** Finds a value by its dot path, e.g. "home.cta.register" */
function find(path: string): unknown {
  return path.split(".").reduce<unknown>(
    (value, key) =>
      value && typeof value === "object"
        ? (value as Record<string, unknown>)[key]
        : undefined,
    copy,
  );
}

/**
 * Hook to access copy text with interpolation support
 */
export function useCopy() {
  /**
   * Get copy text by path with optional interpolation
   * @param path - Dot-notation path to the copy text (e.g., "home.subtitle")
   * @param values - Optional values to interpolate into the text
   */
  const get = (path: string, values?: ReplacementValues): string => {
    const result = find(path);
    if (typeof result !== "string") {
      console.warn(`Copy path does not point to a string: ${path}`);
      return path;
    }
    return interpolate(result, values);
  };

  /**
   * Get all items from an array path
   */
  const getArray = <T>(path: string): T[] => {
    const result = find(path);
    if (!Array.isArray(result)) {
      console.warn(`Copy path does not point to an array: ${path}`);
      return [];
    }
    return result as T[];
  };

  return {
    get,
    getArray,
    copy, // Direct access to the copy object if needed
  };
}
