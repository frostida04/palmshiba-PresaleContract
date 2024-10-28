import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import { parseEther } from "viem";

const USDTModule = buildModule("UsdtModule", (m) => {

  const Usdt = m.contract("USDT");

  return { Usdt };
});

export default USDTModule;
