import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BahtSignIconLight as BahtSignIconLightClassic, BahtSignIconRegular as BahtSignIconRegularClassic, BahtSignIconSolid as BahtSignIconSolidClassic, BahtSignIconThin as BahtSignIconThinClassic } from "../static/classic/b.js";
import { BahtSignIconDefault as BahtSignIconDefaultDuotone, BahtSignIconLight as BahtSignIconLightDuotone, BahtSignIconRegular as BahtSignIconRegularDuotone, BahtSignIconThin as BahtSignIconThinDuotone } from "../static/duotone/b.js";
import { BahtSignIconLight as BahtSignIconLightSharp, BahtSignIconRegular as BahtSignIconRegularSharp, BahtSignIconSolid as BahtSignIconSolidSharp, BahtSignIconThin as BahtSignIconThinSharp } from "../static/sharp/b.js";
import { BahtSignIconLight as BahtSignIconLightSharpDuotone, BahtSignIconRegular as BahtSignIconRegularSharpDuotone, BahtSignIconSolid as BahtSignIconSolidSharpDuotone, BahtSignIconThin as BahtSignIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BahtSignIconLightClassic,
    "regular": BahtSignIconRegularClassic,
    "solid": BahtSignIconSolidClassic,
    "thin": BahtSignIconThinClassic,
  },
  "duotone": {
    "default": BahtSignIconDefaultDuotone,
    "light": BahtSignIconLightDuotone,
    "regular": BahtSignIconRegularDuotone,
    "thin": BahtSignIconThinDuotone,
  },
  "sharp": {
    "light": BahtSignIconLightSharp,
    "regular": BahtSignIconRegularSharp,
    "solid": BahtSignIconSolidSharp,
    "thin": BahtSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": BahtSignIconLightSharpDuotone,
    "regular": BahtSignIconRegularSharpDuotone,
    "solid": BahtSignIconSolidSharpDuotone,
    "thin": BahtSignIconThinSharpDuotone,
  },
};

export const BahtSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
