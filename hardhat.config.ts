import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox-viem";

const { vars } = require("hardhat/config");

// npx hardhat vars set INFURA_API_KEY
// npx hardhat vars set SEPOLIA_PRIVATE_KEY
const ETHERSCAN_API_KEY = vars.get("ETHERSCAN_API_KEY");
const BSCSCAN_API_KEY = vars.get("BSCSCAN_API_KEY");
const SEPOLIA_PRIVATE_KEY = vars.get("SEPOLIA_PRIVATE_KEY");
const WALLET_PRIVATE_KEY = vars.get("WALLET_PRIVATE_KEY");

const config: HardhatUserConfig = {
  solidity: "0.8.24",
  networks: {
    sepolia: {
      url: `https://ethereum-sepolia-rpc.publicnode.com`,
      accounts: [SEPOLIA_PRIVATE_KEY],
    },
    mainnet: {
      url: "https://ethereum-rpc.publicnode.com",
      accounts: [WALLET_PRIVATE_KEY],
    },
    bsc: {
      url: "https://bsc-dataseed1.bnbchain.org",
      accounts: [WALLET_PRIVATE_KEY],
    }
  },
  etherscan: {
    apiKey: {
      sepolia: ETHERSCAN_API_KEY,
      bsc: BSCSCAN_API_KEY,
      mainnet: ETHERSCAN_API_KEY
    },
  },
};

export default config;
