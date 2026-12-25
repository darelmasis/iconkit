import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ConveyorBeltAltIconLight as ConveyorBeltAltIconLightClassic, ConveyorBeltAltIconRegular as ConveyorBeltAltIconRegularClassic, ConveyorBeltAltIconSolid as ConveyorBeltAltIconSolidClassic, ConveyorBeltAltIconThin as ConveyorBeltAltIconThinClassic } from "../static/classic/c.js";
import { ConveyorBeltAltIconDefault as ConveyorBeltAltIconDefaultDuotone, ConveyorBeltAltIconLight as ConveyorBeltAltIconLightDuotone, ConveyorBeltAltIconRegular as ConveyorBeltAltIconRegularDuotone, ConveyorBeltAltIconThin as ConveyorBeltAltIconThinDuotone } from "../static/duotone/c.js";
import { ConveyorBeltAltIconLight as ConveyorBeltAltIconLightSharp, ConveyorBeltAltIconRegular as ConveyorBeltAltIconRegularSharp, ConveyorBeltAltIconSolid as ConveyorBeltAltIconSolidSharp, ConveyorBeltAltIconThin as ConveyorBeltAltIconThinSharp } from "../static/sharp/c.js";
import { ConveyorBeltAltIconLight as ConveyorBeltAltIconLightSharpDuotone, ConveyorBeltAltIconRegular as ConveyorBeltAltIconRegularSharpDuotone, ConveyorBeltAltIconSolid as ConveyorBeltAltIconSolidSharpDuotone, ConveyorBeltAltIconThin as ConveyorBeltAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ConveyorBeltAltIconLightClassic,
    "regular": ConveyorBeltAltIconRegularClassic,
    "solid": ConveyorBeltAltIconSolidClassic,
    "thin": ConveyorBeltAltIconThinClassic,
  },
  "duotone": {
    "default": ConveyorBeltAltIconDefaultDuotone,
    "light": ConveyorBeltAltIconLightDuotone,
    "regular": ConveyorBeltAltIconRegularDuotone,
    "thin": ConveyorBeltAltIconThinDuotone,
  },
  "sharp": {
    "light": ConveyorBeltAltIconLightSharp,
    "regular": ConveyorBeltAltIconRegularSharp,
    "solid": ConveyorBeltAltIconSolidSharp,
    "thin": ConveyorBeltAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ConveyorBeltAltIconLightSharpDuotone,
    "regular": ConveyorBeltAltIconRegularSharpDuotone,
    "solid": ConveyorBeltAltIconSolidSharpDuotone,
    "thin": ConveyorBeltAltIconThinSharpDuotone,
  },
};

export const ConveyorBeltAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
