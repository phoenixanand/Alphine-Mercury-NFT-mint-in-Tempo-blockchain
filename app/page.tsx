// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }



// "use client";

// import { ethers } from "ethers";
// import { CONTRACT_ADDRESS, ABI } from "../constants";
// import { formatUnits } from "ethers";
// export default function Home() {

//   const mintNFT = async () => {
//   if (!(window as any).ethereum) {
//     alert("MetaMask not found");
//     return;
//   }

//   // 🔐 Request wallet connection
//   await (window as any).ethereum.request({
//     method: "eth_requestAccounts",
//   });

//   const provider = new ethers.BrowserProvider(
//     (window as any).ethereum
//   );

//   const signer = await provider.getSigner();

//   const network = await provider.getNetwork();
//   console.log("Connected chainId:", network.chainId.toString());

//   const contract = new ethers.Contract(
//     CONTRACT_ADDRESS,
//     ABI,
//     signer
//   );


//   const tx = await contract.mint(
//     "ipfs://bafkreidssj2gt6odw34bfyfbl6uwwl7ktqtsrirltpisgyw5sndkpijvx4",
  
//   );

//   await tx.wait();
//   alert("NFT Minted!");
// };

//   return (
//      <main style={{
//     padding: 40,
//     backgroundColor: "#0f172a",
//     minHeight: "100vh",
//     color: "white",
//     textAlign: "center"
//   }}>
//     <h1>Phoenix Tempo NFT Mint</h1>

//     <img
//       src="https://ipfs.io/ipfs/bafybeide3idvrcrztiyp5g3ydazosyp25sitiyyu7e5nv6t65xog762ndu"
//       width={300}
//       alt="NFT Preview"
//       style={{ width: 300, margin: "20px auto", borderRadius: 12 }}
//     />

//     <button
//       onClick={mintNFT}
//       style={{
//         padding: "12px 24px",
//         fontSize: 18,
//         cursor: "pointer"
//       }}
//     >
//       Mint NFT & Connect Wallet
//     </button>
//   </main>
//  );
// }



// "use client";

// import { ethers } from "ethers";
// import { useEffect, useState } from "react";
// import { CONTRACT_ADDRESS, ABI } from "../constants";

// export default function Home() {
//   const [minted, setMinted] = useState<number>(0);
//   const [maxSupply, setMaxSupply] = useState<number>(0);

//   const fetchStats = async () => {
//     if (!(window as any).ethereum) return;

//     const provider = new ethers.BrowserProvider(
//       (window as any).ethereum
//     );

//     const contract = new ethers.Contract(
//       CONTRACT_ADDRESS,
//       ABI,
//       provider
//     );

//     const total = await contract.tokenIdCounter();
//     const max = await contract.MAX_SUPPLY();

//     setMinted(Number(total));
//     setMaxSupply(Number(max));
//   };

//   const mintNFT = async () => {
//     if (!(window as any).ethereum) {
//       alert("Install MetaMask");
//       return;
//     }

//     await (window as any).ethereum.request({
//       method: "eth_requestAccounts",
//     });

//     const provider = new ethers.BrowserProvider(
//       (window as any).ethereum
//     );
//     const signer = await provider.getSigner();

//     const contract = new ethers.Contract(
//       CONTRACT_ADDRESS,
//       ABI,
//       signer
//     );

//     const tx = await contract.mint(
//       "ipfs://bafkreidssj2gt6odw34bfyfbl6uwwl7ktqtsrirltpisgyw5sndkpijvx4"
//     );

//     await tx.wait();
//     alert("NFT Minted!");
//     fetchStats();
//   };

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   return (
//     <main
//       style={{
//         display: "flex",
//         gap: 60,
//         padding: 60,
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       {/* NFT IMAGE */}
//       <img
//         src="https://gateway.pinata.cloud/ipfs/bafybeide3idvrcrztiyp5g3ydazosyp25sitiyyu7e5nv6t65xog762ndu"
//         width={420}
//         style={{ borderRadius: 16 }}
//         alt="NFT"
//       />

//       {/* DETAILS */}
//       <div style={{ maxWidth: 400 }}>
//         <h1>Alphine Mercury NFT</h1>
//         <p>
//           Alphine Mercury NFT Collection and mint this nft and get exclusive reward in mainnet and token allocation
//         </p>

//         <p>
//           <strong>Total Minted:</strong>{" "}
//           {minted}/{maxSupply}
//         </p>

//         <button
//           onClick={mintNFT}
//           style={{
//             marginTop: 20,
//             padding: "14px 28px",
//             fontSize: 18,
//             background: "#c026d3",
//             border: "none",
//             borderRadius: 10,
//             color: "white",
//             cursor: "pointer",
//           }}
//         >
//           Mint NFT
//         </button>
//       </div>
//     </main>
//   );
// }


"use client";

import { ethers } from "ethers";
import { useEffect, useState } from "react";
import { CONTRACT_ADDRESS, ABI } from "../constants";


const TEMPO_NETWORK = {
  chainId: "42431", // 42431 in hex
  chainName: "Tempo Testnet (Moderato)",
  nativeCurrency: {
    name: "Tempo",
    symbol: "TEMPO",
    decimals: 18,
  },
  rpcUrls: ["https://rpc.moderato.tempo.xyz"], 
  blockExplorerUrls: ["https://explore.tempo.xyz"],
};

export default function Home() {
  const [minted, setMinted] = useState(0);
  const [maxSupply, setMaxSupply] = useState(0);
  const [walletMinted, setWalletMinted] = useState(0);
  const [maxPerWallet, setMaxPerWallet] = useState(0);
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  const ensureTempoNetwork = async () => {
    const ethereum = (window as any).ethereum;
    if (!ethereum) throw new Error("Wallet not found");
  
    const tempoChainId = "0xA5BF"; // 42431
  
    try {
      // 1️⃣ Try switching first
      await ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: tempoChainId }],
      });
    } catch (switchError: any) {
      // 2️⃣ If chain is not added, add it
      if (
        switchError.code === 4902 ||
        switchError.message?.includes("Unrecognized chain ID")
      ) {
        await ethereum.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: tempoChainId,
              chainName: "Tempo Testnet (Moderato)",
              rpcUrls: ["https://rpc.moderato.tempo.xyz"],
              nativeCurrency: {
                name: "Tempo",
                symbol: "TEMPO",
                decimals: 18,
              },
              blockExplorerUrls: ["https://explore.tempo.xyz"],
            },
          ],
        });
  
        // 3️⃣ AFTER ADDING → SWITCH AGAIN (THIS IS THE MISSING STEP)
        await ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: tempoChainId }],
        });
      } else {
        throw switchError;
      }
    }
  };

  const fetchStats = async () => {
    if (!(window as any).ethereum) return;

    const provider = new ethers.BrowserProvider(
      (window as any).ethereum
    );
    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      ABI,
      provider
    );

    const accounts = await provider.send("eth_accounts", []);
    if (accounts.length > 0) {
    const minted = await contract.mintedPerWallet(accounts[0]);
    const max = await contract.MAX_PER_WALLET();

  setWalletMinted(Number(minted));
  setMaxPerWallet(Number(max));
}

    const total = await contract.tokenIdCounter();
    const max = await contract.MAX_SUPPLY();

    setMinted(Number(total));
    setMaxSupply(Number(max));
  };

  const mintNFT = async () => {
    try {
      setLoading(true);
      setTxHash(null);

      await (window as any).ethereum.request({
        method: "eth_requestAccounts",
      });

      await ensureTempoNetwork();

      const provider = new ethers.BrowserProvider(
        (window as any).ethereum
      );
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        signer
      );

      const tx = await contract.mint(
        "ipfs://bafkreidssj2gt6odw34bfyfbl6uwwl7ktqtsrirltpisgyw5sndkpijvx4"
      );

      setTxHash(tx.hash);
      await tx.wait();

      fetchStats();
    } catch (err: any) {
      alert(`${err.message}: Mint failed`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const soldOut = minted >= maxSupply && maxSupply !== 0;
  const walletLimitReached =
  maxPerWallet > 0 && walletMinted >= maxPerWallet;

  return (
    <main
      style={{
        display: "flex",
        gap: 60,
        padding: 60,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* NFT IMAGE */}
      <img
        src="https://gateway.pinata.cloud/ipfs/bafybeide3idvrcrztiyp5g3ydazosyp25sitiyyu7e5nv6t65xog762ndu"
        width={420}
        style={{ borderRadius: 16 }}
        alt="NFT"
      />

      {/* DETAILS */}
      <div style={{ maxWidth: 420 }}>
        <h1>Alphine Mercury NFT</h1>
        <p>Genesis NFT collection on Tempo.</p>

        <p>
          <strong>Total Minted:</strong>{" "}
          {minted}/{maxSupply}
        </p>

        <button
  onClick={mintNFT}
  disabled={soldOut || walletLimitReached || loading}
  style={{
    marginTop: 20,
    padding: "14px 28px",
    fontSize: 18,
    background:
      soldOut || walletLimitReached ? "#444" : "#c026d3",
    border: "none",
    borderRadius: 10,
    color: "white",
    cursor:
      soldOut || walletLimitReached
        ? "not-allowed"
        : "pointer",
  }}
>
  {soldOut
    ? "Sold Out"
    : walletLimitReached
    ? "Wallet Limit Reached"
    : loading
    ? "Minting..."
    : "Mint NFT"}
</button>
<p style={{ fontSize: 14, opacity: 0.8 }}>
  You minted {walletMinted}/{maxPerWallet} NFTs
</p>

        {/* LOADING INDICATOR */}
        {loading && (
          <p style={{ marginTop: 10 }}>⏳ Transaction pending…</p>
        )}

        {txHash && (
  <p style={{ marginTop: 12 }}>
    <strong>Transaction:</strong>{" "}
    <a
      href={`https://explore.tempo.xyz/tx/${txHash}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        color: "#c026d3",
        wordBreak: "break-all",
        textDecoration: "underline",
      }}
    >
      View on Tempo Explorer
    </a>
  </p>
)}
   
<div
  style={{
    marginTop: 20,
    display: "flex",
    gap: 20,
    fontSize: 14,
  }}
>
  <a
    href="https://alphine-mercury-for-tempo-blockchai-nine.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    style={{ color: "#a855f7", textDecoration: "underline" }}
  >
    🚰 Get Alphine Mercury Tokens
  </a>

  <a
    href="https://twitter.com/Phoenixa104"
    target="_blank"
    rel="noopener noreferrer"
    style={{ color: "#38bdf8", textDecoration: "underline" }}
  >
    🐦 Follow on Twitter
  </a>

  <a
    href="https://docs.tempo.xyz/quickstart/faucet"
    target="_blank"
    rel="noopener noreferrer"
    style={{ color: "white", textDecoration: "underline" }}
  >
    Tempo Faucet
  </a>
</div>

      </div>
    </main>
  );
}