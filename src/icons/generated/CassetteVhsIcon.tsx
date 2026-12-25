import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CassetteVhsIconLight as CassetteVhsIconLightClassic, CassetteVhsIconRegular as CassetteVhsIconRegularClassic, CassetteVhsIconSolid as CassetteVhsIconSolidClassic, CassetteVhsIconThin as CassetteVhsIconThinClassic } from "../static/classic/c.js";
import { CassetteVhsIconDefault as CassetteVhsIconDefaultDuotone, CassetteVhsIconLight as CassetteVhsIconLightDuotone, CassetteVhsIconRegular as CassetteVhsIconRegularDuotone, CassetteVhsIconThin as CassetteVhsIconThinDuotone } from "../static/duotone/c.js";
import { CassetteVhsIconLight as CassetteVhsIconLightSharp, CassetteVhsIconRegular as CassetteVhsIconRegularSharp, CassetteVhsIconSolid as CassetteVhsIconSolidSharp, CassetteVhsIconThin as CassetteVhsIconThinSharp } from "../static/sharp/c.js";
import { CassetteVhsIconLight as CassetteVhsIconLightSharpDuotone, CassetteVhsIconRegular as CassetteVhsIconRegularSharpDuotone, CassetteVhsIconSolid as CassetteVhsIconSolidSharpDuotone, CassetteVhsIconThin as CassetteVhsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CassetteVhsIconLightClassic,
    "regular": CassetteVhsIconRegularClassic,
    "solid": CassetteVhsIconSolidClassic,
    "thin": CassetteVhsIconThinClassic,
  },
  "duotone": {
    "default": CassetteVhsIconDefaultDuotone,
    "light": CassetteVhsIconLightDuotone,
    "regular": CassetteVhsIconRegularDuotone,
    "thin": CassetteVhsIconThinDuotone,
  },
  "sharp": {
    "light": CassetteVhsIconLightSharp,
    "regular": CassetteVhsIconRegularSharp,
    "solid": CassetteVhsIconSolidSharp,
    "thin": CassetteVhsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CassetteVhsIconLightSharpDuotone,
    "regular": CassetteVhsIconRegularSharpDuotone,
    "solid": CassetteVhsIconSolidSharpDuotone,
    "thin": CassetteVhsIconThinSharpDuotone,
  },
};

export const CassetteVhsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
