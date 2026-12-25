import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BinBottlesIconLight as BinBottlesIconLightClassic, BinBottlesIconRegular as BinBottlesIconRegularClassic, BinBottlesIconSolid as BinBottlesIconSolidClassic, BinBottlesIconThin as BinBottlesIconThinClassic } from "../static/classic/b.js";
import { BinBottlesIconDefault as BinBottlesIconDefaultDuotone, BinBottlesIconLight as BinBottlesIconLightDuotone, BinBottlesIconRegular as BinBottlesIconRegularDuotone, BinBottlesIconThin as BinBottlesIconThinDuotone } from "../static/duotone/b.js";
import { BinBottlesIconLight as BinBottlesIconLightSharp, BinBottlesIconRegular as BinBottlesIconRegularSharp, BinBottlesIconSolid as BinBottlesIconSolidSharp, BinBottlesIconThin as BinBottlesIconThinSharp } from "../static/sharp/b.js";
import { BinBottlesIconLight as BinBottlesIconLightSharpDuotone, BinBottlesIconRegular as BinBottlesIconRegularSharpDuotone, BinBottlesIconSolid as BinBottlesIconSolidSharpDuotone, BinBottlesIconThin as BinBottlesIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BinBottlesIconLightClassic,
    "regular": BinBottlesIconRegularClassic,
    "solid": BinBottlesIconSolidClassic,
    "thin": BinBottlesIconThinClassic,
  },
  "duotone": {
    "default": BinBottlesIconDefaultDuotone,
    "light": BinBottlesIconLightDuotone,
    "regular": BinBottlesIconRegularDuotone,
    "thin": BinBottlesIconThinDuotone,
  },
  "sharp": {
    "light": BinBottlesIconLightSharp,
    "regular": BinBottlesIconRegularSharp,
    "solid": BinBottlesIconSolidSharp,
    "thin": BinBottlesIconThinSharp,
  },
  "sharp-duotone": {
    "light": BinBottlesIconLightSharpDuotone,
    "regular": BinBottlesIconRegularSharpDuotone,
    "solid": BinBottlesIconSolidSharpDuotone,
    "thin": BinBottlesIconThinSharpDuotone,
  },
};

export const BinBottlesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
