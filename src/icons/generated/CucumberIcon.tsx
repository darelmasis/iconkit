import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CucumberIconLight as CucumberIconLightClassic, CucumberIconRegular as CucumberIconRegularClassic, CucumberIconSolid as CucumberIconSolidClassic, CucumberIconThin as CucumberIconThinClassic } from "../static/classic/c.js";
import { CucumberIconDefault as CucumberIconDefaultDuotone, CucumberIconLight as CucumberIconLightDuotone, CucumberIconRegular as CucumberIconRegularDuotone, CucumberIconThin as CucumberIconThinDuotone } from "../static/duotone/c.js";
import { CucumberIconLight as CucumberIconLightSharp, CucumberIconRegular as CucumberIconRegularSharp, CucumberIconSolid as CucumberIconSolidSharp, CucumberIconThin as CucumberIconThinSharp } from "../static/sharp/c.js";
import { CucumberIconLight as CucumberIconLightSharpDuotone, CucumberIconRegular as CucumberIconRegularSharpDuotone, CucumberIconSolid as CucumberIconSolidSharpDuotone, CucumberIconThin as CucumberIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CucumberIconLightClassic,
    "regular": CucumberIconRegularClassic,
    "solid": CucumberIconSolidClassic,
    "thin": CucumberIconThinClassic,
  },
  "duotone": {
    "default": CucumberIconDefaultDuotone,
    "light": CucumberIconLightDuotone,
    "regular": CucumberIconRegularDuotone,
    "thin": CucumberIconThinDuotone,
  },
  "sharp": {
    "light": CucumberIconLightSharp,
    "regular": CucumberIconRegularSharp,
    "solid": CucumberIconSolidSharp,
    "thin": CucumberIconThinSharp,
  },
  "sharp-duotone": {
    "light": CucumberIconLightSharpDuotone,
    "regular": CucumberIconRegularSharpDuotone,
    "solid": CucumberIconSolidSharpDuotone,
    "thin": CucumberIconThinSharpDuotone,
  },
};

export const CucumberIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
