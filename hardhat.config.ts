require("dotenv").config();
require("@nomicfoundation/hardhat-toolbox");
require("@nomicfoundation/hardhat-ledger");
require("@matterlabs/hardhat-zksync-solc");
require("@matterlabs/hardhat-zksync-verify");
require('@openzeppelin/hardhat-upgrades');

const DEV = false;

const addon = DEV
  ? { accounts: [process.env.PRIVATE_KEY || ""] }
  : { ledgerAccounts: [process.env.LEDGER_ACCOUNT || ""] };

const config = {
  solidity: {
    version: "0.8.33",
    settings: {
      evmVersion: "cancun",
      optimizer: {
        enabled: true,
        runs: 750,
      },
      viaIR: true,
    },
  },
  
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
      gasMultiplier: 1.2,
    },
    eth: {
      url: process.env.ETH_URL,
      ...addon,
    },
    bsc: {
      url: process.env.BSC_URL,
      ...addon,
    },
    arb: {
      url: process.env.ARB_URL,
      ...addon,
      ledgerOptions: {
        derivationFunction: (x) => `m/44'/60'/${10+x}'/0/0` // legacy derivation path
      }
    },
    polygon: {
      url: process.env.POLY_URL,
      gasPrice: 300000000000,
      ...addon,
    },
    avax: {
      url: process.env.AVAX_URL,
      ...addon,
    },
    op: {
      url: process.env.OP_URL,
      ...addon,
    },
    base: {
      url: process.env.BASE_URL,
      ...addon,
    },
    linea: {
      url: process.env.LINEA_URL,
      ...addon,
    },
    zksync: {
      zksync: true,
      url: process.env.ZKSYNC_URL,
      ethNetwork: "eth",
      verifyURL: 'https://zksync2-mainnet-explorer.zksync.io/contract_verification',
      ...addon,
    },
    blast: {
      url: process.env.BLAST_URL,
      ...addon,
    },
    sepolia: {
      url: process.env.SEPOLIA_URL,
      ...addon,
    },
    snowtrace: {
      url: 'https://api.avax.network/ext/bc/C/rpc',
      ...addon,
    },
  },

  etherscan: {
    apiKey: ""
  },
  
  sourcify: {
    enabled: false,
  },
};

module.exports = config;
