import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DeerRudolphIconLight as DeerRudolphIconLightClassic, DeerRudolphIconRegular as DeerRudolphIconRegularClassic, DeerRudolphIconSolid as DeerRudolphIconSolidClassic, DeerRudolphIconThin as DeerRudolphIconThinClassic } from "../static/classic/d.js";
import { DeerRudolphIconDefault as DeerRudolphIconDefaultDuotone, DeerRudolphIconLight as DeerRudolphIconLightDuotone, DeerRudolphIconRegular as DeerRudolphIconRegularDuotone, DeerRudolphIconThin as DeerRudolphIconThinDuotone } from "../static/duotone/d.js";
import { DeerRudolphIconLight as DeerRudolphIconLightSharp, DeerRudolphIconRegular as DeerRudolphIconRegularSharp, DeerRudolphIconSolid as DeerRudolphIconSolidSharp, DeerRudolphIconThin as DeerRudolphIconThinSharp } from "../static/sharp/d.js";
import { DeerRudolphIconLight as DeerRudolphIconLightSharpDuotone, DeerRudolphIconRegular as DeerRudolphIconRegularSharpDuotone, DeerRudolphIconSolid as DeerRudolphIconSolidSharpDuotone, DeerRudolphIconThin as DeerRudolphIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DeerRudolphIconLightClassic,
    "regular": DeerRudolphIconRegularClassic,
    "solid": DeerRudolphIconSolidClassic,
    "thin": DeerRudolphIconThinClassic,
  },
  "duotone": {
    "default": DeerRudolphIconDefaultDuotone,
    "light": DeerRudolphIconLightDuotone,
    "regular": DeerRudolphIconRegularDuotone,
    "thin": DeerRudolphIconThinDuotone,
  },
  "sharp": {
    "light": DeerRudolphIconLightSharp,
    "regular": DeerRudolphIconRegularSharp,
    "solid": DeerRudolphIconSolidSharp,
    "thin": DeerRudolphIconThinSharp,
  },
  "sharp-duotone": {
    "light": DeerRudolphIconLightSharpDuotone,
    "regular": DeerRudolphIconRegularSharpDuotone,
    "solid": DeerRudolphIconSolidSharpDuotone,
    "thin": DeerRudolphIconThinSharpDuotone,
  },
};

export const DeerRudolphIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
