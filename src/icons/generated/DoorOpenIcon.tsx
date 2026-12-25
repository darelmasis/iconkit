import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DoorOpenIconLight as DoorOpenIconLightClassic, DoorOpenIconRegular as DoorOpenIconRegularClassic, DoorOpenIconSolid as DoorOpenIconSolidClassic, DoorOpenIconThin as DoorOpenIconThinClassic } from "../static/classic/d.js";
import { DoorOpenIconDefault as DoorOpenIconDefaultDuotone, DoorOpenIconLight as DoorOpenIconLightDuotone, DoorOpenIconRegular as DoorOpenIconRegularDuotone, DoorOpenIconThin as DoorOpenIconThinDuotone } from "../static/duotone/d.js";
import { DoorOpenIconLight as DoorOpenIconLightSharp, DoorOpenIconRegular as DoorOpenIconRegularSharp, DoorOpenIconSolid as DoorOpenIconSolidSharp, DoorOpenIconThin as DoorOpenIconThinSharp } from "../static/sharp/d.js";
import { DoorOpenIconLight as DoorOpenIconLightSharpDuotone, DoorOpenIconRegular as DoorOpenIconRegularSharpDuotone, DoorOpenIconSolid as DoorOpenIconSolidSharpDuotone, DoorOpenIconThin as DoorOpenIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DoorOpenIconLightClassic,
    "regular": DoorOpenIconRegularClassic,
    "solid": DoorOpenIconSolidClassic,
    "thin": DoorOpenIconThinClassic,
  },
  "duotone": {
    "default": DoorOpenIconDefaultDuotone,
    "light": DoorOpenIconLightDuotone,
    "regular": DoorOpenIconRegularDuotone,
    "thin": DoorOpenIconThinDuotone,
  },
  "sharp": {
    "light": DoorOpenIconLightSharp,
    "regular": DoorOpenIconRegularSharp,
    "solid": DoorOpenIconSolidSharp,
    "thin": DoorOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": DoorOpenIconLightSharpDuotone,
    "regular": DoorOpenIconRegularSharpDuotone,
    "solid": DoorOpenIconSolidSharpDuotone,
    "thin": DoorOpenIconThinSharpDuotone,
  },
};

export const DoorOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
