// Um tom de 1 s, montado aqui: nenhum arquivo de áudio.
function tocar() {
  const taxa = 8000, dados = new DataView(new ArrayBuffer(44 + taxa));
  const texto = (p, s) => { for (let i = 0; i < s.length; i++) dados.setUint8(p + i, s.charCodeAt(i)); };
  texto(0, "RIFF"); dados.setUint32(4, 36 + taxa, true); texto(8, "WAVEfmt ");
  dados.setUint32(16, 16, true); dados.setUint16(20, 1, true); dados.setUint16(22, 1, true);
  dados.setUint32(24, taxa, true); dados.setUint32(28, taxa, true); dados.setUint16(32, 1, true); dados.setUint16(34, 8, true);
  texto(36, "data"); dados.setUint32(40, taxa, true);
  for (let i = 0; i < taxa; i++) dados.setUint8(44 + i, 128 + 60 * Math.sin((2 * Math.PI * 440 * i) / taxa));
  const diz = (t) => { document.getElementById("audio").textContent = t; };
  new Audio(URL.createObjectURL(new Blob([dados], { type: "audio/wav" }))).play().then(() => diz("tocou"), (e) => diz("não tocou: " + e.name));
}
