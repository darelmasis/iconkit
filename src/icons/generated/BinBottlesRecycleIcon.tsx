import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BinBottlesRecycleIconLight as BinBottlesRecycleIconLightClassic, BinBottlesRecycleIconRegular as BinBottlesRecycleIconRegularClassic, BinBottlesRecycleIconSolid as BinBottlesRecycleIconSolidClassic, BinBottlesRecycleIconThin as BinBottlesRecycleIconThinClassic } from "../static/classic/b.js";
import { BinBottlesRecycleIconDefault as BinBottlesRecycleIconDefaultDuotone, BinBottlesRecycleIconLight as BinBottlesRecycleIconLightDuotone, BinBottlesRecycleIconRegular as BinBottlesRecycleIconRegularDuotone, BinBottlesRecycleIconThin as BinBottlesRecycleIconThinDuotone } from "../static/duotone/b.js";
import { BinBottlesRecycleIconLight as BinBottlesRecycleIconLightSharp, BinBottlesRecycleIconRegular as BinBottlesRecycleIconRegularSharp, BinBottlesRecycleIconSolid as BinBottlesRecycleIconSolidSharp, BinBottlesRecycleIconThin as BinBottlesRecycleIconThinSharp } from "../static/sharp/b.js";
import { BinBottlesRecycleIconLight as BinBottlesRecycleIconLightSharpDuotone, BinBottlesRecycleIconRegular as BinBottlesRecycleIconRegularSharpDuotone, BinBottlesRecycleIconSolid as BinBottlesRecycleIconSolidSharpDuotone, BinBottlesRecycleIconThin as BinBottlesRecycleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BinBottlesRecycleIconLightClassic,
    "regular": BinBottlesRecycleIconRegularClassic,
    "solid": BinBottlesRecycleIconSolidClassic,
    "thin": BinBottlesRecycleIconThinClassic,
  },
  "duotone": {
    "default": BinBottlesRecycleIconDefaultDuotone,
    "light": BinBottlesRecycleIconLightDuotone,
    "regular": BinBottlesRecycleIconRegularDuotone,
    "thin": BinBottlesRecycleIconThinDuotone,
  },
  "sharp": {
    "light": BinBottlesRecycleIconLightSharp,
    "regular": BinBottlesRecycleIconRegularSharp,
    "solid": BinBottlesRecycleIconSolidSharp,
    "thin": BinBottlesRecycleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BinBottlesRecycleIconLightSharpDuotone,
    "regular": BinBottlesRecycleIconRegularSharpDuotone,
    "solid": BinBottlesRecycleIconSolidSharpDuotone,
    "thin": BinBottlesRecycleIconThinSharpDuotone,
  },
};

export const BinBottlesRecycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
