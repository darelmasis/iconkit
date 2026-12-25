import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ConveyorBeltEmptyIconLight as ConveyorBeltEmptyIconLightClassic, ConveyorBeltEmptyIconRegular as ConveyorBeltEmptyIconRegularClassic, ConveyorBeltEmptyIconSolid as ConveyorBeltEmptyIconSolidClassic, ConveyorBeltEmptyIconThin as ConveyorBeltEmptyIconThinClassic } from "../static/classic/c.js";
import { ConveyorBeltEmptyIconDefault as ConveyorBeltEmptyIconDefaultDuotone, ConveyorBeltEmptyIconLight as ConveyorBeltEmptyIconLightDuotone, ConveyorBeltEmptyIconRegular as ConveyorBeltEmptyIconRegularDuotone, ConveyorBeltEmptyIconThin as ConveyorBeltEmptyIconThinDuotone } from "../static/duotone/c.js";
import { ConveyorBeltEmptyIconLight as ConveyorBeltEmptyIconLightSharp, ConveyorBeltEmptyIconRegular as ConveyorBeltEmptyIconRegularSharp, ConveyorBeltEmptyIconSolid as ConveyorBeltEmptyIconSolidSharp, ConveyorBeltEmptyIconThin as ConveyorBeltEmptyIconThinSharp } from "../static/sharp/c.js";
import { ConveyorBeltEmptyIconLight as ConveyorBeltEmptyIconLightSharpDuotone, ConveyorBeltEmptyIconRegular as ConveyorBeltEmptyIconRegularSharpDuotone, ConveyorBeltEmptyIconSolid as ConveyorBeltEmptyIconSolidSharpDuotone, ConveyorBeltEmptyIconThin as ConveyorBeltEmptyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ConveyorBeltEmptyIconLightClassic,
    "regular": ConveyorBeltEmptyIconRegularClassic,
    "solid": ConveyorBeltEmptyIconSolidClassic,
    "thin": ConveyorBeltEmptyIconThinClassic,
  },
  "duotone": {
    "default": ConveyorBeltEmptyIconDefaultDuotone,
    "light": ConveyorBeltEmptyIconLightDuotone,
    "regular": ConveyorBeltEmptyIconRegularDuotone,
    "thin": ConveyorBeltEmptyIconThinDuotone,
  },
  "sharp": {
    "light": ConveyorBeltEmptyIconLightSharp,
    "regular": ConveyorBeltEmptyIconRegularSharp,
    "solid": ConveyorBeltEmptyIconSolidSharp,
    "thin": ConveyorBeltEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ConveyorBeltEmptyIconLightSharpDuotone,
    "regular": ConveyorBeltEmptyIconRegularSharpDuotone,
    "solid": ConveyorBeltEmptyIconSolidSharpDuotone,
    "thin": ConveyorBeltEmptyIconThinSharpDuotone,
  },
};

export const ConveyorBeltEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
