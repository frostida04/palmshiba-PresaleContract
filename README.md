# Sample Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a Hardhat Ignition module that deploys that contract.

Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat ignition deploy ./ignition/modules/Lock.ts
```

USDT token deploy
npx hardhat ignition deploy ignition/modules/USDT.ts --network sepolia --verify
0xB9605985e80f37db324272EB73cd157c9C865e29
    
PSHIBA token deploy
npx hardhat ignition deploy ignition/modules/PSHIBA.ts --network sepolia --verify
0x55A3d1D41e12BdFd46e1B61883E2C2607CAD6e4f

Presale contract deploy
npx hardhat ignition deploy ignition/modules/Presale.ts --network sepolia --verify
0xab55947b121e6fb061F537b395F2970D7De34eb2


//bsc mainnet
pshiba token
npx hardhat ignition deploy ignition/modules/PSHIBA.ts --network bsc --verify
0x5DFADeacc8239edBDa5598AEEd615d18F6825dE9

presale contract
npx hardhat ignition deploy ignition/modules/Presale.ts --network bsc --verify
[0xb222719234E8F63cf067Cdc00b2024E0f61431D2](https://bscscan.com/address/0xb222719234E8F63cf067Cdc00b2024E0f61431D2#code)

https://bscscan.com/address/0x502D334EE743888B1680030A19C22b2934A24087

//mainnet
pshiba token
npx hardhat ignition deploy ignition/modules/PSHIBA.ts --network mainnet --verify
0x5DFADeacc8239edBDa5598AEEd615d18F6825dE9

presale contract
npx hardhat ignition deploy ignition/modules/Presale.ts --network mainnet --verify
[0xBA0029C20FDF1b2dD1Cb5c6aF51E1dEa3D5ae8A1](https://etherscan.io/address/0xBA0029C20FDF1b2dD1Cb5c6aF51E1dEa3D5ae8A1#code)
 - https://etherscan.io/address/0x10aa951fB435e21A85Ca2e3CF6819DaB4887c19A