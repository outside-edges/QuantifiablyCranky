import { createTheme, SimpleGrid } from "@mantine/core";

export const theme = createTheme({
  primaryColor: "teal",
  defaultRadius: "md",
  fontFamily: "Urbanist, system-ui, sans-serif",
  fontFamilyMonospace: "PT Mono, monospace",
  headings: { fontFamily: "Urbanist, system-up, sans-serif" },

  components: {

    SimpleGrid:
      SimpleGrid.extend({
        defaultProps: {
          spacing: "lg"
        }
      })
  }
});