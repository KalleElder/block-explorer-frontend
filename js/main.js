import {
  connectWallet,
  ensureSepoliaNetwork,
  getAddressBalance,
  getLatestBlockNumber,
  isValidAddress,
  sendEthTransaction
} from "./blockchain.js";

import {
  setText,
  getInputValue,
  clearInput,
  setLoading,
  setStatus,
  showToast
} from "./ui.js";

let connectedWalletAddress = "";

const connectWalletBtn = document.getElementById("connectWalletBtn");
const connectWalletBtnSecondary = document.getElementById("connectWalletBtnSecondary");
const copyWalletBtn = document.getElementById("copyWalletBtn");
const getBalanceBtn = document.getElementById("getBalanceBtn");
const getBlockNumberBtn = document.getElementById("getBlockNumberBtn");
const sendTransactionBtn = document.getElementById("sendTransactionBtn");
const toggleBtn = document.getElementById("themeToggle");

function setButtonsDisabled(disabled) {
  if (connectWalletBtn) connectWalletBtn.disabled = disabled;
  if (connectWalletBtnSecondary) connectWalletBtnSecondary.disabled = disabled;
  if (copyWalletBtn) copyWalletBtn.disabled = disabled;
  if (getBalanceBtn) getBalanceBtn.disabled = disabled;
  if (getBlockNumberBtn) getBlockNumberBtn.disabled = disabled;
  if (sendTransactionBtn) sendTransactionBtn.disabled = disabled;
}

function handleError(error) {
  const message = error?.message || "Något gick fel.";
  setStatus(message, "error");
  showToast(message, "error");
}

async function handleConnectWallet() {
  try {
    setButtonsDisabled(true);
    setLoading(true, "Ansluter wallet...");
    await ensureSepoliaNetwork();

    const address = await connectWallet();
    connectedWalletAddress = address;

    setText("walletStatus", address);

    const walletStatText = document.getElementById("walletStatText");
    if (walletStatText) {
      walletStatText.textContent = "Ansluten";
    }

    setStatus("Wallet ansluten.", "success");
    showToast("Wallet ansluten.", "success");
  } catch (error) {
    handleError(error);
  } finally {
    setLoading(false);
    setButtonsDisabled(false);
  }
}

if (connectWalletBtn) {
  connectWalletBtn.addEventListener("click", handleConnectWallet);
}

if (connectWalletBtnSecondary) {
  connectWalletBtnSecondary.addEventListener("click", handleConnectWallet);
}

copyWalletBtn.addEventListener("click", async () => {
  try {
    if (!connectedWalletAddress) {
      throw new Error("Ingen wallet är ansluten ännu.");
    }

    await navigator.clipboard.writeText(connectedWalletAddress);
    setStatus("Adressen kopierades.", "success");
    showToast("Wallet-adress kopierad.", "success");
  } catch (error) {
    handleError(error);
  }
});

getBalanceBtn.addEventListener("click", async () => {
  try {
    const address = getInputValue("addressInput");

    if (!isValidAddress(address)) {
      throw new Error("Du måste skriva in en giltig Ethereum-adress.");
    }

    setButtonsDisabled(true);
    setLoading(true, "Hämtar saldo...");
    await ensureSepoliaNetwork();

    const balance = await getAddressBalance(address);
    setText("balanceResult", `Saldo: ${balance} ETH`);
    setStatus("Saldo hämtat.", "success");
    showToast("Saldot hämtades.", "success");
  } catch (error) {
    handleError(error);
  } finally {
    setLoading(false);
    setButtonsDisabled(false);
  }
});

getBlockNumberBtn.addEventListener("click", async () => {
  try {
    setButtonsDisabled(true);
    setLoading(true, "Hämtar blocknummer...");
    await ensureSepoliaNetwork();

    const blockNumber = await getLatestBlockNumber();
    setText("blockNumberResult", `Blocknummer: ${blockNumber}`);
    setStatus("Blocknummer hämtat.", "success");
    showToast("Blocknummer uppdaterat.", "success");
  } catch (error) {
    handleError(error);
  } finally {
    setLoading(false);
    setButtonsDisabled(false);
  }
});

sendTransactionBtn.addEventListener("click", async () => {
  try {
    const to = getInputValue("toInput");
    const amount = getInputValue("amountInput");

    if (!isValidAddress(to)) {
      throw new Error("Du måste skriva in en giltig mottagaradress.");
    }

    if (!amount || Number(amount) <= 0) {
      throw new Error("Du måste skriva in ett giltigt belopp i ETH.");
    }

    setButtonsDisabled(true);
    setLoading(true, "Skickar transaktion...");
    await ensureSepoliaNetwork();

    const txHash = await sendEthTransaction(to, amount);
    setText("txResult", `Transaktion skickad: ${txHash}`);
    setStatus("Transaktionen skickades och bekräftades.", "success");
    showToast("Transaktion genomförd.", "success");

    clearInput("toInput");
    clearInput("amountInput");
  } catch (error) {
    handleError(error);
  } finally {
    setLoading(false);
    setButtonsDisabled(false);
  }
});

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    toggleBtn.textContent = "☀️";
  } else {
    toggleBtn.textContent = "🌙";
  }
});
