import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CauldronIconLight as CauldronIconLightClassic, CauldronIconRegular as CauldronIconRegularClassic, CauldronIconSolid as CauldronIconSolidClassic, CauldronIconThin as CauldronIconThinClassic } from "../static/classic/c.js";
import { CauldronIconDefault as CauldronIconDefaultDuotone, CauldronIconLight as CauldronIconLightDuotone, CauldronIconRegular as CauldronIconRegularDuotone, CauldronIconThin as CauldronIconThinDuotone } from "../static/duotone/c.js";
import { CauldronIconLight as CauldronIconLightSharp, CauldronIconRegular as CauldronIconRegularSharp, CauldronIconSolid as CauldronIconSolidSharp, CauldronIconThin as CauldronIconThinSharp } from "../static/sharp/c.js";
import { CauldronIconLight as CauldronIconLightSharpDuotone, CauldronIconRegular as CauldronIconRegularSharpDuotone, CauldronIconSolid as CauldronIconSolidSharpDuotone, CauldronIconThin as CauldronIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CauldronIconLightClassic,
    "regular": CauldronIconRegularClassic,
    "solid": CauldronIconSolidClassic,
    "thin": CauldronIconThinClassic,
  },
  "duotone": {
    "default": CauldronIconDefaultDuotone,
    "light": CauldronIconLightDuotone,
    "regular": CauldronIconRegularDuotone,
    "thin": CauldronIconThinDuotone,
  },
  "sharp": {
    "light": CauldronIconLightSharp,
    "regular": CauldronIconRegularSharp,
    "solid": CauldronIconSolidSharp,
    "thin": CauldronIconThinSharp,
  },
  "sharp-duotone": {
    "light": CauldronIconLightSharpDuotone,
    "regular": CauldronIconRegularSharpDuotone,
    "solid": CauldronIconSolidSharpDuotone,
    "thin": CauldronIconThinSharpDuotone,
  },
};

export const CauldronIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
