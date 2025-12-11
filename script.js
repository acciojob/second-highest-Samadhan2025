function secondHighest(arr) {
    if (arr.length < 2) return -Infinity;

    const unique = [...new Set(arr)];

    if (unique.length < 2) return -Infinity;

    unique.sort((a, b) => b - a);
    return unique[1];
}

// ------ READ FROM prompt(), THEN alert() RESULT ------
(function () {
    const n = Number(prompt(""));  

    let arr = [];
    for (let i = 0; i < n; i++) {
        arr.push(Number(prompt("")));
    }

    alert(secondHighest(arr));
})();
