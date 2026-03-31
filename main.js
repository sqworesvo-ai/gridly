
let way = {
    a: 0,
    // b: undefined,
    // c: undefined,
    // d: undefined,
    // e: undefined,
    ab: 25,
    ac: 30,
    bc: 35,
    be: 50,
    cd: 10,
    ce: 35,
    de: 20,
    abc: ab + bc,
    abe: ab + be,
    acd: ac + cd,
    ace: ac + ce,
    abce: ab + bc + ce,
    abcd: ab + bc + cd,
    acde: ac + cd + de,
    abcde: ab + bc + cd + de,
    min: Math.min(abe,ace,abce,acde,abcde),
    func() {alert(way.min)}
}

way.func()