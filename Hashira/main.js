import fs from "fs";

function lanAt0(x, y) {
  const k = x.length;
  let res = 0n;

  for (let i = 0; i < k; i++) {
    let num = 1n, den = 1n;
    const xi = BigInt(x[i]);

    for (let j = 0; j < k; j++) {
      if (i === j) continue;
      const xj = BigInt(x[j]);
      num *= -xj;
      den *= xi - xj;
    }

    const li = num / den;
    res += y[i] * li;
  }

  return res;
}

function getPoints(file) {
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const k = data.keys.k;
  const x = [], y = [];

  for (const [key, val] of Object.entries(data)) {
    if (key === "keys") continue;
    const base = parseInt(val.base);
    const num = BigInt(parseInt(val.value, base));
    x.push(parseInt(key));
    y.push(num);
  }

  const points = x.map((v, i) => ({ x: v, y: y[i] }))
    .sort((a, b) => a.x - b.x)
    .slice(0, k);

  return { x: points.map(p => p.x), y: points.map(p => p.y) };
}

function find(file) {
  const { x, y } = getPoints(file);
  const raw = lanAt0(x, y);

  const MOD = 2n ** 256n;
  const secret = ((raw % MOD) + MOD) % MOD; // ensure always positive

  console.log(`Secret for ${file}:`, secret.toString());
}

find("testcase1.json");
find("testcase2.json");