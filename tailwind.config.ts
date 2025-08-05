import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

import { CSSRuleObject } from 'tailwindcss/types/config'

const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      spacing: {
        0.5: '2px',
        1.25: '5px',
        1.5: '6px',
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      const spacing = {
        '0': 0,
        '0.5': 0.125,
        '1': 0.25,
        '1.25': 0.3125,
      }

      const largerFluidUtilities: CSSRuleObject = {}

      // Generate spacing utilities (padding, margin, gap)
      for (const [size, multiplier] of Object.entries(spacing)) {
        // Escape dots in decimal spacing keys for valid CSS selectors
        const escapedSize = size.replace('.', String.raw`\.`)
        console.log({ size, escapedSize })
        const spacingValue = `calc(var(--fluid-spacing) * ${multiplier})`

        // Padding
        largerFluidUtilities[`.p-${escapedSize}`] = {
          padding: `${spacingValue} !important`,
        }
        largerFluidUtilities[`.px-${escapedSize}`] = {
          'padding-left': `${spacingValue} !important`,
          'padding-right': `${spacingValue} !important`,
        }
        largerFluidUtilities[`.py-${escapedSize}`] = {
          'padding-top': `${spacingValue} !important`,
          'padding-bottom': `${spacingValue} !important`,
        }
        largerFluidUtilities[`.pt-${escapedSize}`] = {
          'padding-top': `${spacingValue} !important`,
        }
        largerFluidUtilities[`.pr-${escapedSize}`] = {
          'padding-right': `${spacingValue} !important`,
        }
        largerFluidUtilities[`.pb-${escapedSize}`] = {
          'padding-bottom': `${spacingValue} !important`,
        }
        largerFluidUtilities[`.pl-${escapedSize}`] = {
          'padding-left': `${spacingValue} !important`,
        }
      }

      // Generate fluid spacing utilities
      const fluidUtilities = {
        '@media (min-width: 1728px)': largerFluidUtilities,
      }

      addBase(fluidUtilities)
    }),
  ],
} satisfies Config

export default config
