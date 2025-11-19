// ---------------- Main ---------------------
function main() {
    console.log("*****************    print the first 10 even numbers.  *********************");
    printeven(10);
    console.log("*******************************    DONE  ************************************\n\n");

    console.log("***************** print the first 15 Fibonacci numbers.*********************");
    printfib(15);
    console.log("*******************************   DONE   ************************************\n\n");

    console.log("*****************    print the first 10 powers of 2.   *********************");
    print2power(10);
    console.log("*******************************   DONE   ************************************\n\n");

    let listL = [19, 84, 55, 10, 5, 2, 9, 7];
    console.log("************* find the largest number in an array of integers.**************");
    printlarge(listL);
    console.log("*******************************   DONE   ************************************\n\n");

    console.log("*************        print a pattern of stars.(Square)       **************");
    printstars(8);
    console.log("*******************************   DONE   ************************************\n\n");

    console.log("*************      check if a given number is prime or not.       **************");
    isprime(8);
    console.log("*******************************   DONE   ************************************\n\n");

    console.log("************* calculate the sum of the digits of a given integer **************");
    sumdig(87474);
    console.log("*******************************   DONE   ************************************\n\n");

    console.log("*************               reverse a string..               **************");
    strreverse("fayadh");
    console.log("*******************************   DONE   ************************************\n\n");

    console.log("*************  count the number of vowels in a given string.  **************");
    vowelcount("fayadh");
    console.log("*******************************   DONE   ************************************\n\n");

    console.log("*************  find the sum of all even numbers from 1 to 100.  **************");
    addnums(1, 100);
    console.log("*******************************   DONE   ************************************\n\n");

    console.log("*************        find the factorial of a number.         **************");
    console.log(fact(10));
    console.log("*******************************   DONE   ************************************\n\n");

    console.log("*************  sort an array of integers in ascending order    **************");
    let toBeSorted = [4, 34, 7, 9, 10];

    console.log("unsorted list:");
    console.log(toBeSorted.join(", "));

    console.log("Sorted list:");
    console.log(Lsort(toBeSorted).join(", "));
    console.log("*******************************   DONE   ************************************\n\n");
}


// ---------------- Functions ---------------------

function printeven(trgt) {
    let temp = 0;
    let count = 0;

    while (count < trgt) {
        if ((temp % 2) === 0) {
            console.log(temp);
            temp++;
            count++;
        } else {
            temp++;
        }
    }
}

function printfib(trgt) {
    let count = 0;
    let num = 1;
    let prev = 0;

    while (count < trgt) {
        console.log(num);

        let temp = num;
        num = num + prev;
        prev = temp;

        count++;
    }
}

function print2power(trgt) {
    for (let i = 0; i < trgt; i++) {
        console.log(2 ** i);
    }
}

function printlarge(list) {
    let large = list[0];

    for (let i = 1; i < list.length; i++) {
        if (list[i] > large) {
            large = list[i];
        }
    }

    console.log(large);
}

function printstars(trgt) {
    for (let j = 0; j < trgt; j++) {
        let line = "";
        for (let i = 0; i < trgt; i++) {
            line += "  *";
        }
        console.log(line);
    }
}

function isprime(trgt) {
    if (trgt === 2) {
        console.log(`${trgt} is prime`);
        return;
    }

    if (trgt === 0 || trgt === 1) {
        console.log(`${trgt} NOT is prime`);
        return;
    }

    for (let i = 3; i < trgt; i++) {
        if (trgt % i === 0) {
            console.log(`${trgt} NOT is prime`);
            return;
        }
    }

    console.log(`${trgt} is prime`);
}

function sumdig(trgt) {
    let sum = 0;
    let digits = trgt.toString();

    for (let c of digits) {
        sum += parseInt(c);
    }

    console.log(sum);
}

function strreverse(trgt) {
    let res = "";
    for (let i = trgt.length - 1; i >= 0; i--) {
        res += trgt[i];
    }
    console.log(res);
}

function vowelcount(trgt) {
    let sum = 0;
    for (let c of trgt) {
        if ("aeouy".includes(c)) {
            sum++;
        }
    }
    console.log(sum);
}

function addnums(start, end) {
    let sum = 0;
    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }
    console.log(sum);
}

function fact(trgt) {
    if (trgt === 1 || trgt === 0) return 1;
    return trgt * fact(trgt - 1);
}

function Lsort(trgt) {
    let len = trgt.length - 1;

    for (let i = 0; i < len; i++) {
        for (let j = 0; j < len; j++) {
            if (trgt[j] > trgt[j + 1]) {
                let temp = trgt[j];
                trgt[j] = trgt[j + 1];
                trgt[j + 1] = temp;
            }
        }
    }
    return trgt;
}


// Run main
main();
