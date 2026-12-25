import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneConnectionIconLight as PhoneConnectionIconLightClassic, PhoneConnectionIconRegular as PhoneConnectionIconRegularClassic, PhoneConnectionIconSolid as PhoneConnectionIconSolidClassic, PhoneConnectionIconThin as PhoneConnectionIconThinClassic } from "../static/classic/p.js";
import { PhoneConnectionIconDefault as PhoneConnectionIconDefaultDuotone, PhoneConnectionIconLight as PhoneConnectionIconLightDuotone, PhoneConnectionIconRegular as PhoneConnectionIconRegularDuotone, PhoneConnectionIconThin as PhoneConnectionIconThinDuotone } from "../static/duotone/p.js";
import { PhoneConnectionIconLight as PhoneConnectionIconLightSharp, PhoneConnectionIconRegular as PhoneConnectionIconRegularSharp, PhoneConnectionIconSolid as PhoneConnectionIconSolidSharp, PhoneConnectionIconThin as PhoneConnectionIconThinSharp } from "../static/sharp/p.js";
import { PhoneConnectionIconLight as PhoneConnectionIconLightSharpDuotone, PhoneConnectionIconRegular as PhoneConnectionIconRegularSharpDuotone, PhoneConnectionIconSolid as PhoneConnectionIconSolidSharpDuotone, PhoneConnectionIconThin as PhoneConnectionIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneConnectionIconLightClassic,
    "regular": PhoneConnectionIconRegularClassic,
    "solid": PhoneConnectionIconSolidClassic,
    "thin": PhoneConnectionIconThinClassic,
  },
  "duotone": {
    "default": PhoneConnectionIconDefaultDuotone,
    "light": PhoneConnectionIconLightDuotone,
    "regular": PhoneConnectionIconRegularDuotone,
    "thin": PhoneConnectionIconThinDuotone,
  },
  "sharp": {
    "light": PhoneConnectionIconLightSharp,
    "regular": PhoneConnectionIconRegularSharp,
    "solid": PhoneConnectionIconSolidSharp,
    "thin": PhoneConnectionIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneConnectionIconLightSharpDuotone,
    "regular": PhoneConnectionIconRegularSharpDuotone,
    "solid": PhoneConnectionIconSolidSharpDuotone,
    "thin": PhoneConnectionIconThinSharpDuotone,
  },
};

export const PhoneConnectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
