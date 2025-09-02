const CONTRACT_ADDRESS = 'So1anaM00M00M00M00M00M00M00M00M00M000000';
const PUMPFUN_URL = 'https://pump.fun/coin/REPLACE_WITH_YOUR_TOKEN';

document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contract').textContent = CONTRACT_ADDRESS;
document.getElementById('pumpLink').href = PUMPFUN_URL;

document.getElementById('copyBtn').addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText(CONTRACT_ADDRESS);
    alert('Copied: ' + CONTRACT_ADDRESS);
  }catch(e){ alert('Copy failed.'); }
});
