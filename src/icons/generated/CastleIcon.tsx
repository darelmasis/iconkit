import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CastleIconRegular as CastleIconRegularChisel } from "../static/chisel/c.js";
import { CastleIconLight as CastleIconLightClassic, CastleIconRegular as CastleIconRegularClassic, CastleIconSolid as CastleIconSolidClassic, CastleIconThin as CastleIconThinClassic } from "../static/classic/c.js";
import { CastleIconDefault as CastleIconDefaultDuotone, CastleIconLight as CastleIconLightDuotone, CastleIconRegular as CastleIconRegularDuotone, CastleIconThin as CastleIconThinDuotone } from "../static/duotone/c.js";
import { CastleIconLight as CastleIconLightSharp, CastleIconRegular as CastleIconRegularSharp, CastleIconSolid as CastleIconSolidSharp, CastleIconThin as CastleIconThinSharp } from "../static/sharp/c.js";
import { CastleIconLight as CastleIconLightSharpDuotone, CastleIconRegular as CastleIconRegularSharpDuotone, CastleIconSolid as CastleIconSolidSharpDuotone, CastleIconThin as CastleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CastleIconRegularChisel,
  },
  "classic": {
    "light": CastleIconLightClassic,
    "regular": CastleIconRegularClassic,
    "solid": CastleIconSolidClassic,
    "thin": CastleIconThinClassic,
  },
  "duotone": {
    "default": CastleIconDefaultDuotone,
    "light": CastleIconLightDuotone,
    "regular": CastleIconRegularDuotone,
    "thin": CastleIconThinDuotone,
  },
  "sharp": {
    "light": CastleIconLightSharp,
    "regular": CastleIconRegularSharp,
    "solid": CastleIconSolidSharp,
    "thin": CastleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CastleIconLightSharpDuotone,
    "regular": CastleIconRegularSharpDuotone,
    "solid": CastleIconSolidSharpDuotone,
    "thin": CastleIconThinSharpDuotone,
  },
};

export const CastleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
