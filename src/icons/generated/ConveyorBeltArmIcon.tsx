import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ConveyorBeltArmIconLight as ConveyorBeltArmIconLightClassic, ConveyorBeltArmIconRegular as ConveyorBeltArmIconRegularClassic, ConveyorBeltArmIconSolid as ConveyorBeltArmIconSolidClassic, ConveyorBeltArmIconThin as ConveyorBeltArmIconThinClassic } from "../static/classic/c.js";
import { ConveyorBeltArmIconDefault as ConveyorBeltArmIconDefaultDuotone, ConveyorBeltArmIconLight as ConveyorBeltArmIconLightDuotone, ConveyorBeltArmIconRegular as ConveyorBeltArmIconRegularDuotone, ConveyorBeltArmIconThin as ConveyorBeltArmIconThinDuotone } from "../static/duotone/c.js";
import { ConveyorBeltArmIconLight as ConveyorBeltArmIconLightSharp, ConveyorBeltArmIconRegular as ConveyorBeltArmIconRegularSharp, ConveyorBeltArmIconSolid as ConveyorBeltArmIconSolidSharp, ConveyorBeltArmIconThin as ConveyorBeltArmIconThinSharp } from "../static/sharp/c.js";
import { ConveyorBeltArmIconLight as ConveyorBeltArmIconLightSharpDuotone, ConveyorBeltArmIconRegular as ConveyorBeltArmIconRegularSharpDuotone, ConveyorBeltArmIconSolid as ConveyorBeltArmIconSolidSharpDuotone, ConveyorBeltArmIconThin as ConveyorBeltArmIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ConveyorBeltArmIconLightClassic,
    "regular": ConveyorBeltArmIconRegularClassic,
    "solid": ConveyorBeltArmIconSolidClassic,
    "thin": ConveyorBeltArmIconThinClassic,
  },
  "duotone": {
    "default": ConveyorBeltArmIconDefaultDuotone,
    "light": ConveyorBeltArmIconLightDuotone,
    "regular": ConveyorBeltArmIconRegularDuotone,
    "thin": ConveyorBeltArmIconThinDuotone,
  },
  "sharp": {
    "light": ConveyorBeltArmIconLightSharp,
    "regular": ConveyorBeltArmIconRegularSharp,
    "solid": ConveyorBeltArmIconSolidSharp,
    "thin": ConveyorBeltArmIconThinSharp,
  },
  "sharp-duotone": {
    "light": ConveyorBeltArmIconLightSharpDuotone,
    "regular": ConveyorBeltArmIconRegularSharpDuotone,
    "solid": ConveyorBeltArmIconSolidSharpDuotone,
    "thin": ConveyorBeltArmIconThinSharpDuotone,
  },
};

export const ConveyorBeltArmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
