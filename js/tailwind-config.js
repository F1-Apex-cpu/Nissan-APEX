tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "secondary-container": "#e5e2e1",
        "on-error-container": "#93000a",
        "background": "#f9f9f9",
        "on-surface": "#1a1c1c",
        "outline": "#906f6e",
        "on-secondary-container": "#656464",
        "on-primary-container": "#ffd1d0",
        "surface-container-high": "#e8e8e8",
        "on-primary-fixed": "#400009",
        "error-container": "#ffdad6",
        "secondary": "#5f5e5e",
        "on-primary": "#ffffff",
        "tertiary-fixed-dim": "#c7c6c6",
        "surface-bright": "#f9f9f9",
        "on-tertiary-container": "#dcdbdb",
        "on-secondary-fixed": "#1c1b1b",
        "on-secondary-fixed-variant": "#474646",
        "inverse-primary": "#ffb3b3",
        "primary-fixed": "#ffdad9",
        "tertiary-container": "#606060",
        "on-surface-variant": "#5c3f3f",
        "surface-container-highest": "#e2e2e2",
        "secondary-fixed-dim": "#c8c6c5",
        "secondary-fixed": "#e5e2e1",
        "primary-container": "#c3002f",
        "primary": "#960022",
        "on-primary-fixed-variant": "#920021",
        "inverse-on-surface": "#f1f1f1",
        "tertiary-fixed": "#e4e2e2",
        "on-tertiary-fixed": "#1b1c1c",
        "tertiary": "#484849",
        "on-secondary": "#ffffff",
        "surface-variant": "#e2e2e2",
        "primary-fixed-dim": "#ffb3b3",
        "on-tertiary-fixed-variant": "#464747",
        "surface-container-lowest": "#ffffff",
        "surface-dim": "#dadada",
        "surface": "#f9f9f9",
        "on-tertiary": "#ffffff",
        "inverse-surface": "#2f3131",
        "surface-tint": "#bf002e",
        "surface-container-low": "#f3f3f3",
        "error": "#ba1a1a",
        "surface-container": "#eeeeee",
        "outline-variant": "#e5bdbc",
        "on-error": "#ffffff",
        "on-background": "#1a1c1c"
      },
      borderRadius: { "DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "full": "0.75rem" },
      spacing: {
        "container-margin-desktop": "64px", "xs": "4px", "lg": "48px", "xl": "80px",
        "container-margin-mobile": "16px", "md": "24px", "gutter": "16px", "base": "8px", "sm": "12px"
      },
      fontFamily: {
        "body-md": ["Inter"], "display-lg": ["Montserrat"], "label-sm": ["Inter"],
        "headline-md": ["Montserrat"], "label-md": ["Inter"], "body-lg": ["Inter"],
        "headline-sm": ["Montserrat"], "display-lg-mobile": ["Montserrat"]
      },
      fontSize: {
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "headline-sm": ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "display-lg-mobile": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "700" }]
      }
    }
  }
};
