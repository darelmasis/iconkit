import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VenusDoubleIconLight as VenusDoubleIconLightClassic, VenusDoubleIconRegular as VenusDoubleIconRegularClassic, VenusDoubleIconSolid as VenusDoubleIconSolidClassic, VenusDoubleIconThin as VenusDoubleIconThinClassic } from "../static/classic/v.js";
import { VenusDoubleIconDefault as VenusDoubleIconDefaultDuotone, VenusDoubleIconLight as VenusDoubleIconLightDuotone, VenusDoubleIconRegular as VenusDoubleIconRegularDuotone, VenusDoubleIconThin as VenusDoubleIconThinDuotone } from "../static/duotone/v.js";
import { VenusDoubleIconLight as VenusDoubleIconLightSharp, VenusDoubleIconRegular as VenusDoubleIconRegularSharp, VenusDoubleIconSolid as VenusDoubleIconSolidSharp, VenusDoubleIconThin as VenusDoubleIconThinSharp } from "../static/sharp/v.js";
import { VenusDoubleIconLight as VenusDoubleIconLightSharpDuotone, VenusDoubleIconRegular as VenusDoubleIconRegularSharpDuotone, VenusDoubleIconSolid as VenusDoubleIconSolidSharpDuotone, VenusDoubleIconThin as VenusDoubleIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VenusDoubleIconLightClassic,
    "regular": VenusDoubleIconRegularClassic,
    "solid": VenusDoubleIconSolidClassic,
    "thin": VenusDoubleIconThinClassic,
  },
  "duotone": {
    "default": VenusDoubleIconDefaultDuotone,
    "light": VenusDoubleIconLightDuotone,
    "regular": VenusDoubleIconRegularDuotone,
    "thin": VenusDoubleIconThinDuotone,
  },
  "sharp": {
    "light": VenusDoubleIconLightSharp,
    "regular": VenusDoubleIconRegularSharp,
    "solid": VenusDoubleIconSolidSharp,
    "thin": VenusDoubleIconThinSharp,
  },
  "sharp-duotone": {
    "light": VenusDoubleIconLightSharpDuotone,
    "regular": VenusDoubleIconRegularSharpDuotone,
    "solid": VenusDoubleIconSolidSharpDuotone,
    "thin": VenusDoubleIconThinSharpDuotone,
  },
};

export const VenusDoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
