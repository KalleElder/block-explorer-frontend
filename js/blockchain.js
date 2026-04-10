import { ethers } from "ethers";

const SEPOLIA_CHAIN_ID = "0xaa36a7";

export async function getProvider() {
  if (!window.ethereum) {
    throw new Error("MetaMask är inte installerat.");
  }

  return new ethers.BrowserProvider(window.ethereum);
}

export async function connectWallet() {
  if (!window.ethereum) {
    throw new Error("MetaMask är inte installerat.");
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });

  const provider = await getProvider();
  const signer = await provider.getSigner();
  return await signer.getAddress();
}

export async function ensureSepoliaNetwork() {
  if (!window.ethereum) {
    throw new Error("MetaMask är inte installerat.");
  }

  const chainId = await window.ethereum.request({ method: "eth_chainId" });

  if (chainId !== SEPOLIA_CHAIN_ID) {
    throw new Error("Fel nätverk. Byt till Sepolia i MetaMask.");
  }
}

export function isValidAddress(address) {
  return ethers.isAddress(address);
}

export async function getAddressBalance(address) {
  const provider = await getProvider();
  const balance = await provider.getBalance(address);
  return ethers.formatEther(balance);
}

export async function getLatestBlockNumber() {
  const provider = await getProvider();
  return await provider.getBlockNumber();
}

export async function sendEthTransaction(to, amount) {
  const provider = await getProvider();
  const signer = await provider.getSigner();

  const tx = await signer.sendTransaction({
    to,
    value: ethers.parseEther(amount)
  });

  await tx.wait();
  return tx.hash;
}
