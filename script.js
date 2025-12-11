//your JS code here. If required.
function secondHighest(arr) {
    if (arr.length < 2) return -Infinity;

    // Remove duplicates
    const unique = [...new Set(arr)];

    // If all values were same → only 1 unique value
    if (unique.length < 2) return -Infinity;

    // Sort in descending order
    unique.sort((a, b) => b - a);

    return unique[1]; // 2nd highest element
}
