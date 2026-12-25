import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BinIconLight as BinIconLightClassic, BinIconRegular as BinIconRegularClassic, BinIconSolid as BinIconSolidClassic, BinIconThin as BinIconThinClassic } from "../static/classic/b.js";
import { BinIconDefault as BinIconDefaultDuotone, BinIconLight as BinIconLightDuotone, BinIconRegular as BinIconRegularDuotone, BinIconThin as BinIconThinDuotone } from "../static/duotone/b.js";
import { BinIconLight as BinIconLightSharp, BinIconRegular as BinIconRegularSharp, BinIconSolid as BinIconSolidSharp, BinIconThin as BinIconThinSharp } from "../static/sharp/b.js";
import { BinIconLight as BinIconLightSharpDuotone, BinIconRegular as BinIconRegularSharpDuotone, BinIconSolid as BinIconSolidSharpDuotone, BinIconThin as BinIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BinIconLightClassic,
    "regular": BinIconRegularClassic,
    "solid": BinIconSolidClassic,
    "thin": BinIconThinClassic,
  },
  "duotone": {
    "default": BinIconDefaultDuotone,
    "light": BinIconLightDuotone,
    "regular": BinIconRegularDuotone,
    "thin": BinIconThinDuotone,
  },
  "sharp": {
    "light": BinIconLightSharp,
    "regular": BinIconRegularSharp,
    "solid": BinIconSolidSharp,
    "thin": BinIconThinSharp,
  },
  "sharp-duotone": {
    "light": BinIconLightSharpDuotone,
    "regular": BinIconRegularSharpDuotone,
    "solid": BinIconSolidSharpDuotone,
    "thin": BinIconThinSharpDuotone,
  },
};

export const BinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
