const PLATE_CM=26,REACH=11.6,UPRIGHT=["nigiri","taco"],COOKED={},SHAPES={"jollof-rice":{"kind":"heap","art":"jollof1"},"fried-plantain-dodo":{"kind":"each","art":"dodo","g":10,"cm":5,"slim":0.85},"fried-chicken":{"kind":"each","art":"drum","g":75,"cm":12,"slim":0.6},"suya-beef":{"kind":"each","art":"stick","g":50,"cm":21,"slim":0.16},"egusi-soup":{"kind":"bowl","art":"bowlEgusi","cm":12.5,"holds":350},"pounded-yam":{"kind":"ball","art":"ballWhite"},"akara":{"kind":"each","art":"akara1","g":25,"cm":5.2},"tacos-beef":{"kind":"each","art":"taco","g":100,"cm":14,"slim":0.62},"fried-egg-omelette":{"kind":"each","art":"friedEgg","g":60,"cm":11},"roasted-plantain-boli":{"kind":"each","art":"boli","g":200,"cm":18,"slim":0.25},"samosa":{"kind":"each","art":"samosa","g":50,"cm":8.5,"slim":0.91},"meat-pie":{"kind":"each","art":"meatpie","g":140,"cm":13.5,"slim":0.52},"burger":{"kind":"each","art":"burger","g":220,"cm":11.5},"sushi-salmon-nigiri":{"kind":"each","art":"nigiri","g":40,"cm":6,"slim":0.6},"dal-lentil-curry":{"kind":"bowl","art":"bowlDal","cm":12.5,"holds":350},"chapati-roti":{"kind":"each","art":"round","g":60,"cm":17,"slim":1,"stack":true},"biryani-chicken":{"kind":"heap","art":"biryani"},"ugali-maize-meal":{"kind":"ball","art":"ballWhite"},"sukuma-wiki":{"kind":"bowl","art":"bowlLeaf","cm":12.5,"holds":350},"waakye":{"kind":"heap","art":"ricebeans1"},"puff-puff":{"kind":"each","art":"puff","g":30,"cm":5.2},"pizza-pepperoni-slice":{"kind":"each","art":"pizza","g":110,"cm":15.5,"slim":0.81},"avocado":{"kind":"each","art":"avocado","g":100,"cm":10,"slim":0.71},"shawarma-chicken":{"kind":"each","art":"shawarma","g":350,"cm":20,"slim":0.33},"banana":{"kind":"each","art":"banana","g":120,"cm":18,"slim":0.5},"groundnuts-roasted":{"kind":"bowl","art":"nuts","cm":8,"holds":60},"orange":{"kind":"each","art":"orange1","g":130,"cm":7.4},"boiled-corn":{"kind":"each","art":"corn","g":150,"cm":18,"slim":0.34},"pawpaw":{"kind":"each","art":"pawpaw","g":150,"cm":17,"slim":0.28},"bread-white":{"kind":"each","art":"slice","g":35,"cm":11,"slim":1,"stack":true},"garden-egg":{"kind":"each","art":"gardenegg","g":60,"cm":6.5,"slim":0.62},"pap-ogi-akamu":{"kind":"bowl","art":"bowlPap","cm":12.5,"holds":350},"sweet-potato-boiled":{"kind":"each","art":"sweetpotato","g":150,"cm":13,"slim":0.4},"boiled-egg":{"kind":"each","art":"egg","g":50,"cm":5.7,"slim":0.77},"oats-cooked-with-water":{"kind":"bowl","art":"oats","cm":14,"holds":400},"tuwo-masara":{"kind":"ball","art":"ballWhite"},"miyan-kuka":{"kind":"bowl","art":"bowlLeaf","cm":12.5,"holds":350},"custard-with-milk-sugar":{"kind":"bowl","art":"bowlCustard","cm":12.5,"holds":350},"beans-boiled-plain":{"kind":"heap","art":"beans1"},"tomato-stew-no-meat":{"kind":"sauce","art":"stew1"},"moi-moi":{"kind":"each","art":"moimoi","g":150,"cm":9.5,"slim":0.8},"indomie-1-pack-cooked-with-seasoning":{"kind":"heap","art":"noodles1"},"ewa-agoyin-mashed-beans":{"kind":"heap","art":"agoyin1"},"agoyin-sauce":{"kind":"sauce","art":"stew1"},"white-rice-boiled":{"kind":"heap","art":"rice1"},"boiled-plantain-unripe":{"kind":"each","art":"plantain","g":180,"cm":18,"slim":0.25},"yam-porridge":{"kind":"bowl","art":"bowlYam","cm":15,"holds":450},"fufu-cassava":{"kind":"ball","art":"ballWhite"},"ogbono-soup":{"kind":"bowl","art":"bowlOkra","cm":12.5,"holds":350},"ponmo-cow-skin":{"kind":"each","art":"ponmo","g":50,"cm":7.5,"slim":0.69},"plantain-porridge":{"kind":"bowl","art":"bowlPlantain","cm":15,"holds":450},"boiled-yam":{"kind":"each","art":"yam","g":100,"cm":9.5},"eba-garri-swallow":{"kind":"ball","art":"ballEba"},"beef-cooked":{"kind":"each","art":"meat","g":40,"cm":4.8},"beans-porridge":{"kind":"heap","art":"beans1"},"rice-and-beans":{"kind":"heap","art":"ricebeans1"},"spaghetti-jollof-style":{"kind":"heap","art":"pasta"},"amala-yam-flour":{"kind":"ball","art":"ballAmala"},"ewedu-soup":{"kind":"bowl","art":"bowlOkra","cm":12.5,"holds":350},"gbegiri-soup":{"kind":"bowl","art":"bowlDal","cm":12.5,"holds":350},"okra-soup":{"kind":"bowl","art":"bowlOkra","cm":12.5,"holds":350},"fish-boiled-or-grilled":{"kind":"each","art":"fish","g":100,"cm":17,"slim":0.42},"goat-meat-cooked":{"kind":"each","art":"meat","g":50,"cm":5.2},"fried-fish-mackerel-titus":{"kind":"each","art":"fish","g":100,"cm":17,"slim":0.42},"semovita-semolina":{"kind":"ball","art":"ballWhite"},"efo-riro":{"kind":"bowl","art":"bowlLeaf","cm":12.5,"holds":350}},PARTS={"jollof1":0.88,"dodo":0.81,"drum":0.72,"stick":0.85,"bowlEgusi":0.84,"ballWhite":0.75,"akara1":0.8,"taco":0.8,"friedEgg":0.74,"boli":0.79,"samosa":0.74,"meatpie":0.81,"burger":0.85,"nigiri":0.8,"bowlDal":0.84,"round":0.79,"biryani":0.8,"bowlLeaf":0.84,"ricebeans1":0.92,"puff":0.71,"pizza":0.87,"avocado":0.78,"shawarma":0.88,"banana":0.78,"nuts":0.82,"orange1":0.71,"corn":0.72,"pawpaw":0.83,"slice":0.82,"gardenegg":0.79,"bowlPap":0.84,"sweetpotato":0.84,"egg":0.77,"oats":0.82,"bowlCustard":0.84,"beans1":0.91,"stew1":0.81,"moimoi":0.77,"noodles1":0.73,"agoyin1":0.91,"rice1":0.88,"plantain":0.86,"bowlYam":0.85,"bowlOkra":0.84,"ponmo":0.84,"bowlPlantain":0.85,"yam":0.85,"ballEba":0.74,"meat":0.79,"pasta":0.66,"ballAmala":0.77,"fish":0.86};
const partOf=(a)=>PARTS[a]??0.85,shapeOf=(id)=>SHAPES[id]??null;
"use strict";
const heapCm = (g, wide = 1) => 0.935 * Math.sqrt(g) * wide;
const ballCm = (g) => 1.32 * Math.cbrt(g);
const sauceCm = (g) => 1.15 * Math.sqrt(g);
const MOST = 12;
function countOf(grams, one) {
    const n = grams / one, full = Math.floor(n + 0.05), rest = n - full;
    if (!full)
        return [Math.cbrt(Math.max(0.05, n))];
    if (rest < 0.4)
        return Array.from({ length: full }, () => Math.cbrt(n / full));
    return [...Array.from({ length: full }, () => 1), Math.cbrt(rest)];
}
function huddle(n, d) {
    if (n < 5)
        return [[[0, 0]], [[-0.5, 0], [0.5, 0]], [[0, -0.577], [-0.5, 0.289], [0.5, 0.289]], [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]][n - 1].map(([x, y]) => [x * d, y * d]);
    const spots = [];
    for (let q = -3; q <= 3; q++)
        for (let r = -3; r <= 3; r++)
            spots.push([(q + r / 2) * d, r * 0.866 * d]);
    return spots.sort((a, b) => Math.hypot(...a) - Math.hypot(...b) || Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])).slice(0, n);
}
function groupOf(foodId, grams) {
    const shape = shapeOf(foodId, grams);
    const g = grams * (COOKED[foodId] ?? 1);
    if (!shape || !(g > 0))
        return null;
    const one = (cm, x = 0, y = 0, r = 0) => ({ art: shape.art, x, y, w: cm / partOf(shape.art), r });
    const made = (bits, radius, cut = false) => ({ group: { id: foodId, bits, radius, shape, x: 0, y: 0 }, cut });
    if (shape.kind === 'heap')
        return made([one(heapCm(g, shape.wide))], heapCm(g, shape.wide) / 2);
    if (shape.kind === 'sauce')
        return made([one(sauceCm(g))], sauceCm(g) / 2);
    if (shape.kind === 'ball')
        return made([one(ballCm(g))], ballCm(g) / 2);
    const all = shape.kind === 'bowl' ? Array.from({ length: Math.max(1, Math.ceil(g / shape.holds - 0.05)) }, () => 1) : countOf(g, shape.g);
    const some = all.slice(0, MOST), cut = all.length > MOST, n = some.length, { cm } = shape;
    const slim = shape.kind === 'each' ? (shape.slim ?? 1) : 1;
    if (shape.kind === 'each' && shape.stack) {
        const dx = Math.min(2.6, 9 / n), dy = dx * 0.5;
        return made(some.map((s, i) => one(cm * s, (i - (n - 1) / 2) * dx, (i - (n - 1) / 2) * dy, i * 4 - 2 * (n - 1))), (cm * 1.12) / 2 + (Math.hypot(dx, dy) * (n - 1)) / 2, cut);
    }
    if (slim < 0.7) {
        const gap = cm * slim * 1.04, half = Math.ceil(n / 2);
        const size = (rows, long) => Math.hypot((cm * rows) / 2, (gap * (long - 1)) / 2 + (long > 1 ? (cm * slim) / 4 : 0));
        const long = size(2, half) < size(1, n) ? half : n;
        return made(some.map((s, i) => {
            const row = Math.floor(i / long), inRow = row ? n - long : long;
            return one(cm * s, long < n ? (row - 0.5) * cm * 1.02 : 0, ((i % long) - (inRow - 1) / 2) * gap, UPRIGHT.includes(shape.art) ? 90 : 0);
        }), size(long < n ? 2 : 1, long), cut);
    }
    const at = huddle(n, cm * 0.9);
    const mx = at.reduce((a, p) => a + p[0], 0) / n, my = at.reduce((a, p) => a + p[1], 0) / n;
    return made(some.map((s, i) => one(cm * s, at[i][0] - mx, at[i][1] - my, n > 1 ? ((i * 47) % 40) - 20 : 0)), Math.max(...at.map(([x, y]) => Math.hypot(x - mx, y - my))) + cm / 2, cut);
}
function pack(groups, close) {
    const placed = [];
    let mx = 0, my = 0, mass = 0;
    for (const g of groups) {
        if (placed.length) {
            let best = Infinity;
            for (const p of placed) {
                const d = (p.radius + g.radius) * close;
                for (let i = 0; i < 24; i++) {
                    const a = ((i * 15 + 14) * Math.PI) / 180, x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d;
                    const far = Math.hypot(x - mx / mass, y - my / mass) + g.radius;
                    if (far < best - 0.001 && !placed.some((q) => q !== p && Math.hypot(q.x - x, q.y - y) < (q.radius + g.radius) * close * 0.98))
                        [best, g.x, g.y] = [far, x, y];
                }
            }
        }
        const m = g.radius ** 2;
        [mx, my, mass] = [mx + g.x * m, my + g.y * m, mass + m];
        placed.push(g);
    }
    const { x, y, r } = round(placed);
    for (const g of placed)
        [g.x, g.y] = [g.x - x, g.y - y];
    return r;
}
function round(gs) {
    let x = gs[0].x, y = gs[0].y, r = 0;
    for (let i = 0; i < 40; i++) {
        const far = gs.reduce((a, g) => (Math.hypot(g.x - x, g.y - y) + g.radius > Math.hypot(a.x - x, a.y - y) + a.radius ? g : a));
        r = Math.hypot(far.x - x, far.y - y) + far.radius;
        const k = 0.5 / (i + 2);
        x += (far.x - x) * k * 2;
        y += (far.y - y) * k * 2;
    }
    return { x, y, r };
}
function serve(eaten, edge = REACH) {
    const sum = new Map();
    for (const e of eaten)
        sum.set(e.foodId, (sum.get(e.foodId) ?? 0) + e.grams);
    const made = [...sum].map(([id, g]) => groupOf(id, g)).filter((x) => x !== null);
    let cut = made.some((x) => x.cut);
    const all = made.map((x) => x.group).sort((a, b) => b.radius - a.radius);
    const heaps = all.filter((g) => g.shape.kind === 'heap');
    const sauces = heaps.length ? all.filter((g) => g.shape.kind === 'sauce') : [];
    const lying = all.filter((g) => !sauces.includes(g)).slice(0, 8);
    if (!lying.length)
        return { foods: [], scale: 1, over: false };
    let reach = 0;
    for (const close of [0.97, 0.82, 0.68]) {
        for (const g of lying)
            [g.x, g.y] = [0, 0];
        reach = pack(lying, close);
        if (reach <= edge)
            break;
    }
    sauces.forEach((s, i) => {
        const k = Math.min(1, (heaps[0].radius * 0.8) / s.radius);
        s.bits[0].w *= k;
        s.x = heaps[0].x + heaps[0].radius * (i ? -0.25 : 0.12);
        s.y = heaps[0].y + heaps[0].radius * (i ? 0.2 : -0.08);
    });
    const scale = Math.min(1, edge / reach);
    if (scale < 0.9)
        cut = true;
    const u = scale / (PLATE_CM / 2);
    const foods = [...lying, ...sauces].flatMap((g) => g.bits.map((b, i) => ({ id: `${g.id}-${i}`, img: b.art, x: (g.x + b.x) * u, y: (g.y + b.y) * u, w: b.w * u, r: b.r })));
    return { foods, scale, over: cut };
}

export { serve };
