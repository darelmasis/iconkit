import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BetamaxIconLight as BetamaxIconLightClassic, BetamaxIconRegular as BetamaxIconRegularClassic, BetamaxIconSolid as BetamaxIconSolidClassic, BetamaxIconThin as BetamaxIconThinClassic } from "../static/classic/b.js";
import { BetamaxIconDefault as BetamaxIconDefaultDuotone, BetamaxIconLight as BetamaxIconLightDuotone, BetamaxIconRegular as BetamaxIconRegularDuotone, BetamaxIconThin as BetamaxIconThinDuotone } from "../static/duotone/b.js";
import { BetamaxIconLight as BetamaxIconLightSharp, BetamaxIconRegular as BetamaxIconRegularSharp, BetamaxIconSolid as BetamaxIconSolidSharp, BetamaxIconThin as BetamaxIconThinSharp } from "../static/sharp/b.js";
import { BetamaxIconLight as BetamaxIconLightSharpDuotone, BetamaxIconRegular as BetamaxIconRegularSharpDuotone, BetamaxIconSolid as BetamaxIconSolidSharpDuotone, BetamaxIconThin as BetamaxIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BetamaxIconLightClassic,
    "regular": BetamaxIconRegularClassic,
    "solid": BetamaxIconSolidClassic,
    "thin": BetamaxIconThinClassic,
  },
  "duotone": {
    "default": BetamaxIconDefaultDuotone,
    "light": BetamaxIconLightDuotone,
    "regular": BetamaxIconRegularDuotone,
    "thin": BetamaxIconThinDuotone,
  },
  "sharp": {
    "light": BetamaxIconLightSharp,
    "regular": BetamaxIconRegularSharp,
    "solid": BetamaxIconSolidSharp,
    "thin": BetamaxIconThinSharp,
  },
  "sharp-duotone": {
    "light": BetamaxIconLightSharpDuotone,
    "regular": BetamaxIconRegularSharpDuotone,
    "solid": BetamaxIconSolidSharpDuotone,
    "thin": BetamaxIconThinSharpDuotone,
  },
};

export const BetamaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
