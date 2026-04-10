# Ethereum Block Explorer

Det här projektet är en frontend-applikation byggd med HTML, CSS och JavaScript. 
Applikationen använder ethers.js tillsammans med MetaMask för att konsumera Ethereum-blockkedjan via testnätverket Sepolia.

Syftet med projektet är att visa hur man kan interagera med en blockkedja från en frontend-applikation och lösa praktiska problem som att hämta saldo, visa blockdata och skicka transaktioner.

---

## Funktioner

- hämta saldo för en valfri Ethereum-adress (visas i ETH)
- visa aktuellt blocknummer i blockkedjan
- skicka transaktioner via MetaMask
- kopiera wallet-adress
- dark/light mode
- loading states vid anrop till blockkedjan
- tydliga statusmeddelanden
- toast-notiser för feedback till användaren

---

## Tekniker

- JavaScript (ES6 moduler)
- ethers.js
- MetaMask (EIP-1193 provider)
- HTML & CSS

---

## Struktur (Separation of Concerns)

Projektet är uppdelat i flera filer för att hålla koden tydlig och lätt att underhålla:

- `main.js`  
  Hanterar applikationens flöde och event listeners

- `blockchain.js`  
  Ansvarar för all kommunikation med Ethereum (saldo, blocknummer, transaktioner)

- `ui.js`  
  Hanterar DOM-manipulation, statusmeddelanden, loading state och toast-notiser

---

## Installation

1. Klona projektet:

```bash
git clone https://github.com/KalleElder/block-explorer-frontend
cd block-explorer-frontend  }
});
