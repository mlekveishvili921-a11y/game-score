const MAX_LIVES = 3;
const LIFE_PENALTY = 20;
const LEVEL_BONUS = 50;

// 1. დონეების ქულები: 1-ლი დონე — 10, მე-2 — 20, მე-3 — 30 …
function getLevelPoints(levels) {
    let points = 0;
// Bug 1: points იქმნებოდა ციკლის შიგნით (block scope) და return ვერ ხედავდა → let points = 0 გავიტანე ციკლის გარეთ
    for (let level = 1; level <= levels; level++) {
        points += level * 10;
    }

    return points;
}

// 2. ბონუსი: 5 ან მეტი გავლილი დონისთვის — 50
function getBonus(levels) {
    if (levels >= 5) {
        // Bug2: მკაცრი უტოლობა levels > 5 5-ს გამოტოვებდა → შევცვალე levels >= 5-ით
        return LEVEL_BONUS;
    }

    return 0;
}

// 3. ჯარიმა: ყოველ დაკარგულ სიცოცხლეზე — 20
function getPenalty(lives) {
    let penalty = 0;
    //Bug3:არასწორი იყო const რადგან აქ მნიშვნელობა იცვლება->შევცვალე const let-ით
    if (lives < MAX_LIVES) {
        penalty = (MAX_LIVES - lives) * LIFE_PENALTY;
    }

    return penalty;
}

// 4. საბოლოო ქულა + ბონუსი
function getScore(levels, lives, coins) {
    let validCoins = 0;
    const numCoins = Number(coins);
    //Bug4:coins იყო string და  სრულდებოდა კონკატენაცია და არა მიმატება-> coins გადავაქციე number-ად

    if (numCoins >= 0) {
        validCoins = numCoins;
    }

    let points= getLevelPoints(levels) + getBonus(levels) - getPenalty(lives) + validCoins;

    if (points < 0) {
        points = 0;
    }

    return points;
}

// 5. წოდება: 150-დან — ოქრო, 50-დან — ვერცხლი, დანარჩენი — ბრინჯაო
function getRank(score) {
    let rank = 'ბრინჯაო';

    if (score >= 150) {
        rank = 'ოქრო';
    }else if (score >= 50) {
        rank = 'ვერცხლი';
    }
    // Bug 5: მეორე ცალკე if გადააწერდა 'ოქრო'-ს 'ვერცხლი'-თ → შევცვალე else if-ით

    return rank;
}

// 6. შედეგის დაბეჭდვა
function printResult(player, levels, lives, coins) {
    const score = getScore(levels, lives, coins);
    console.log(`${player}: ${score} ქულა — ${getRank(score)}`);
}

printResult('ლუკა', 5, 2, '10');
printResult('ანა', 3, 3, '0');
printResult('დათო', 2, 2, '4');
//ბონუსი
printResult('საბა', 1, 0, '0');
printResult('ელენე', 3, 3, 'abc');