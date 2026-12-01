import { createAppKit } from '@reown/appkit/react'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { sepolia } from '@reown/appkit/networks'

const projectId = '592fafa51467d11004a4b6f31247d4c6'  // <-- fill it back

createAppKit({
  adapters: [new EthersAdapter()],
  networks: [sepolia],
  defaultNetwork: sepolia,
  projectId,
  metadata: {
    name: 'QFX Ledger',
    description: 'Educational Simulation',
    url: 'http://localhost:5173',
    icons: []
  },
  features: { analytics: false, email: false, socials: false },
  featuredWalletIds: [                            // <-- ADD THIS
    'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96', // MetaMask
    '4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0', // Trust Wallet
    '1ae92b26df02f0abca6304df07debccd18262fdf5fe82daa81593582dac9a369', // Rainbow
    'fd20dc426fb37566d803205b19bbc1d4096b4e067acb77b14908b1e37b2d1',  // Coinbase
  ],
})