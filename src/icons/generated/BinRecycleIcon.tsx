import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BinRecycleIconLight as BinRecycleIconLightClassic, BinRecycleIconRegular as BinRecycleIconRegularClassic, BinRecycleIconSolid as BinRecycleIconSolidClassic, BinRecycleIconThin as BinRecycleIconThinClassic } from "../static/classic/b.js";
import { BinRecycleIconDefault as BinRecycleIconDefaultDuotone, BinRecycleIconLight as BinRecycleIconLightDuotone, BinRecycleIconRegular as BinRecycleIconRegularDuotone, BinRecycleIconThin as BinRecycleIconThinDuotone } from "../static/duotone/b.js";
import { BinRecycleIconLight as BinRecycleIconLightSharp, BinRecycleIconRegular as BinRecycleIconRegularSharp, BinRecycleIconSolid as BinRecycleIconSolidSharp, BinRecycleIconThin as BinRecycleIconThinSharp } from "../static/sharp/b.js";
import { BinRecycleIconLight as BinRecycleIconLightSharpDuotone, BinRecycleIconRegular as BinRecycleIconRegularSharpDuotone, BinRecycleIconSolid as BinRecycleIconSolidSharpDuotone, BinRecycleIconThin as BinRecycleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BinRecycleIconLightClassic,
    "regular": BinRecycleIconRegularClassic,
    "solid": BinRecycleIconSolidClassic,
    "thin": BinRecycleIconThinClassic,
  },
  "duotone": {
    "default": BinRecycleIconDefaultDuotone,
    "light": BinRecycleIconLightDuotone,
    "regular": BinRecycleIconRegularDuotone,
    "thin": BinRecycleIconThinDuotone,
  },
  "sharp": {
    "light": BinRecycleIconLightSharp,
    "regular": BinRecycleIconRegularSharp,
    "solid": BinRecycleIconSolidSharp,
    "thin": BinRecycleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BinRecycleIconLightSharpDuotone,
    "regular": BinRecycleIconRegularSharpDuotone,
    "solid": BinRecycleIconSolidSharpDuotone,
    "thin": BinRecycleIconThinSharpDuotone,
  },
};

export const BinRecycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
