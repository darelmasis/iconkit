import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ConveyorBeltIconLight as ConveyorBeltIconLightClassic, ConveyorBeltIconRegular as ConveyorBeltIconRegularClassic, ConveyorBeltIconSolid as ConveyorBeltIconSolidClassic, ConveyorBeltIconThin as ConveyorBeltIconThinClassic } from "../static/classic/c.js";
import { ConveyorBeltIconDefault as ConveyorBeltIconDefaultDuotone, ConveyorBeltIconLight as ConveyorBeltIconLightDuotone, ConveyorBeltIconRegular as ConveyorBeltIconRegularDuotone, ConveyorBeltIconThin as ConveyorBeltIconThinDuotone } from "../static/duotone/c.js";
import { ConveyorBeltIconLight as ConveyorBeltIconLightSharp, ConveyorBeltIconRegular as ConveyorBeltIconRegularSharp, ConveyorBeltIconSolid as ConveyorBeltIconSolidSharp, ConveyorBeltIconThin as ConveyorBeltIconThinSharp } from "../static/sharp/c.js";
import { ConveyorBeltIconLight as ConveyorBeltIconLightSharpDuotone, ConveyorBeltIconRegular as ConveyorBeltIconRegularSharpDuotone, ConveyorBeltIconSolid as ConveyorBeltIconSolidSharpDuotone, ConveyorBeltIconThin as ConveyorBeltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ConveyorBeltIconLightClassic,
    "regular": ConveyorBeltIconRegularClassic,
    "solid": ConveyorBeltIconSolidClassic,
    "thin": ConveyorBeltIconThinClassic,
  },
  "duotone": {
    "default": ConveyorBeltIconDefaultDuotone,
    "light": ConveyorBeltIconLightDuotone,
    "regular": ConveyorBeltIconRegularDuotone,
    "thin": ConveyorBeltIconThinDuotone,
  },
  "sharp": {
    "light": ConveyorBeltIconLightSharp,
    "regular": ConveyorBeltIconRegularSharp,
    "solid": ConveyorBeltIconSolidSharp,
    "thin": ConveyorBeltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ConveyorBeltIconLightSharpDuotone,
    "regular": ConveyorBeltIconRegularSharpDuotone,
    "solid": ConveyorBeltIconSolidSharpDuotone,
    "thin": ConveyorBeltIconThinSharpDuotone,
  },
};

export const ConveyorBeltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
