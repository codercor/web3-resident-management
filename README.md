# Resident registration on Ethereum

A 2023 prototype for exploring how a Next.js application interacts with an Ethereum smart contract. The contract handles resident registration, income declarations and tax payments.

## Follow a registration

1. Start with the [Next.js page](frontend/src/app/page.tsx) and the [UI components](frontend/src/components). The frontend uses Web3.js and a [contract ABI](frontend/src/abi) to call the contract.
2. In [ResidentRegistration.sol](backend/contracts/ResidentRegistration.sol), follow `registerResident` and `updateResident` to see how a record changes. Compare the lookup functions with `declareIncome` and `payTax`.
3. Read the [Truffle tests](backend/test) alongside the [deployment script](backend/migrations/1_ResidentRegistration.js) to see how the prototype exercises the contract.

## Scope and privacy

Use synthetic records, a disposable local development chain and test accounts with no real funds. A login screen does not make public blockchain data confidential. Never enter personal identifiers or financial information in this prototype.

The repository preserves the original Truffle setup. Review the network configuration before running it locally. Keep wallet material and provider credentials out of source control and logs.

[Backend license](backend/LICENSE)
