import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrateAppleIconLight as CrateAppleIconLightClassic, CrateAppleIconRegular as CrateAppleIconRegularClassic, CrateAppleIconSolid as CrateAppleIconSolidClassic, CrateAppleIconThin as CrateAppleIconThinClassic } from "../static/classic/c.js";
import { CrateAppleIconDefault as CrateAppleIconDefaultDuotone, CrateAppleIconLight as CrateAppleIconLightDuotone, CrateAppleIconRegular as CrateAppleIconRegularDuotone, CrateAppleIconThin as CrateAppleIconThinDuotone } from "../static/duotone/c.js";
import { CrateAppleIconLight as CrateAppleIconLightSharp, CrateAppleIconRegular as CrateAppleIconRegularSharp, CrateAppleIconSolid as CrateAppleIconSolidSharp, CrateAppleIconThin as CrateAppleIconThinSharp } from "../static/sharp/c.js";
import { CrateAppleIconLight as CrateAppleIconLightSharpDuotone, CrateAppleIconRegular as CrateAppleIconRegularSharpDuotone, CrateAppleIconSolid as CrateAppleIconSolidSharpDuotone, CrateAppleIconThin as CrateAppleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CrateAppleIconLightClassic,
    "regular": CrateAppleIconRegularClassic,
    "solid": CrateAppleIconSolidClassic,
    "thin": CrateAppleIconThinClassic,
  },
  "duotone": {
    "default": CrateAppleIconDefaultDuotone,
    "light": CrateAppleIconLightDuotone,
    "regular": CrateAppleIconRegularDuotone,
    "thin": CrateAppleIconThinDuotone,
  },
  "sharp": {
    "light": CrateAppleIconLightSharp,
    "regular": CrateAppleIconRegularSharp,
    "solid": CrateAppleIconSolidSharp,
    "thin": CrateAppleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrateAppleIconLightSharpDuotone,
    "regular": CrateAppleIconRegularSharpDuotone,
    "solid": CrateAppleIconSolidSharpDuotone,
    "thin": CrateAppleIconThinSharpDuotone,
  },
};

export const CrateAppleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
