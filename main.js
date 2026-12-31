{
  // The taco from days_since_taco.ino: 5 x 8 pixel characters, three across.
  const art = [
    [0b00001, 0b00111, 0b01110, 0b01001, 0b11011, 0b10111, 0b10111, 0],
    [0b10101, 0b11111, 0b00000, 0b11111, 0b11111, 0b01110, 0b11111, 0],
    [0b10000, 0b11100, 0b01110, 0b10010, 0b11011, 0b11101, 0b11101, 0],
    [0b10000, 0b11000, 0b01000, 0b10000, 0b11000, 0b11000, 0b11000, 0],
    [0b10100, 0b11000, 0b00000, 0b11100, 0b11100, 0b01000, 0b11000, 0],
    [0b00000, 0b00100, 0b01100, 0b01000, 0b11010, 0b10100, 0b10100, 0],
    [0, 0, 0, 0, 0, 0, 0b01001, 0b00100],
  ];
  const frames = [[0, 1, 2], [0, 1, 3], [0, 1], [0, 4], [0], [5], [6]];
  const times = [2000, 400, 400, 400, 400, 400, 900];
  const svg = document.getElementById('taco-pixels');

  const draw = f => {
    let out = '';
    frames[f].forEach((char, i) => art[char].forEach((row, y) => {
      for (let x = 0; x < 5; x++)
        if (row & (16 >> x)) out += `<rect x="${i * 6 + x}" y="${y}" width=".9" height=".9"/>`;
    }));
    svg.innerHTML = out;
  };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const play = f => {
    draw(f);
    if (!still) setTimeout(play, times[f], (f + 1) % frames.length);
  };
  play(0);
}
