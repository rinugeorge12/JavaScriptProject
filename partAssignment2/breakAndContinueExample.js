// Demonstration of break and continue

console.log("Demonstrating continue:");

for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log(i);
}

console.log("Demonstrating break:");

for (let i = 1; i <= 5; i++) {

    if (i === 5) {
        break;
    }

    console.log(i);
}
