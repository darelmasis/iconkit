import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellsIconLight as BellsIconLightClassic, BellsIconRegular as BellsIconRegularClassic, BellsIconSolid as BellsIconSolidClassic, BellsIconThin as BellsIconThinClassic } from "../static/classic/b.js";
import { BellsIconDefault as BellsIconDefaultDuotone, BellsIconLight as BellsIconLightDuotone, BellsIconRegular as BellsIconRegularDuotone, BellsIconThin as BellsIconThinDuotone } from "../static/duotone/b.js";
import { BellsIconLight as BellsIconLightSharp, BellsIconRegular as BellsIconRegularSharp, BellsIconSolid as BellsIconSolidSharp, BellsIconThin as BellsIconThinSharp } from "../static/sharp/b.js";
import { BellsIconLight as BellsIconLightSharpDuotone, BellsIconRegular as BellsIconRegularSharpDuotone, BellsIconSolid as BellsIconSolidSharpDuotone, BellsIconThin as BellsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BellsIconLightClassic,
    "regular": BellsIconRegularClassic,
    "solid": BellsIconSolidClassic,
    "thin": BellsIconThinClassic,
  },
  "duotone": {
    "default": BellsIconDefaultDuotone,
    "light": BellsIconLightDuotone,
    "regular": BellsIconRegularDuotone,
    "thin": BellsIconThinDuotone,
  },
  "sharp": {
    "light": BellsIconLightSharp,
    "regular": BellsIconRegularSharp,
    "solid": BellsIconSolidSharp,
    "thin": BellsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellsIconLightSharpDuotone,
    "regular": BellsIconRegularSharpDuotone,
    "solid": BellsIconSolidSharpDuotone,
    "thin": BellsIconThinSharpDuotone,
  },
};

export const BellsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
