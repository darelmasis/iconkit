import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OutletIconLight as OutletIconLightClassic, OutletIconRegular as OutletIconRegularClassic, OutletIconSolid as OutletIconSolidClassic, OutletIconThin as OutletIconThinClassic } from "../static/classic/o.js";
import { OutletIconDefault as OutletIconDefaultDuotone, OutletIconLight as OutletIconLightDuotone, OutletIconRegular as OutletIconRegularDuotone, OutletIconThin as OutletIconThinDuotone } from "../static/duotone/o.js";
import { OutletIconLight as OutletIconLightSharp, OutletIconRegular as OutletIconRegularSharp, OutletIconSolid as OutletIconSolidSharp, OutletIconThin as OutletIconThinSharp } from "../static/sharp/o.js";
import { OutletIconLight as OutletIconLightSharpDuotone, OutletIconRegular as OutletIconRegularSharpDuotone, OutletIconSolid as OutletIconSolidSharpDuotone, OutletIconThin as OutletIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OutletIconLightClassic,
    "regular": OutletIconRegularClassic,
    "solid": OutletIconSolidClassic,
    "thin": OutletIconThinClassic,
  },
  "duotone": {
    "default": OutletIconDefaultDuotone,
    "light": OutletIconLightDuotone,
    "regular": OutletIconRegularDuotone,
    "thin": OutletIconThinDuotone,
  },
  "sharp": {
    "light": OutletIconLightSharp,
    "regular": OutletIconRegularSharp,
    "solid": OutletIconSolidSharp,
    "thin": OutletIconThinSharp,
  },
  "sharp-duotone": {
    "light": OutletIconLightSharpDuotone,
    "regular": OutletIconRegularSharpDuotone,
    "solid": OutletIconSolidSharpDuotone,
    "thin": OutletIconThinSharpDuotone,
  },
};

export const OutletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
