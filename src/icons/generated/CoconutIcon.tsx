import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoconutIconLight as CoconutIconLightClassic, CoconutIconRegular as CoconutIconRegularClassic, CoconutIconSolid as CoconutIconSolidClassic, CoconutIconThin as CoconutIconThinClassic } from "../static/classic/c.js";
import { CoconutIconDefault as CoconutIconDefaultDuotone, CoconutIconLight as CoconutIconLightDuotone, CoconutIconRegular as CoconutIconRegularDuotone, CoconutIconThin as CoconutIconThinDuotone } from "../static/duotone/c.js";
import { CoconutIconLight as CoconutIconLightSharp, CoconutIconRegular as CoconutIconRegularSharp, CoconutIconSolid as CoconutIconSolidSharp, CoconutIconThin as CoconutIconThinSharp } from "../static/sharp/c.js";
import { CoconutIconLight as CoconutIconLightSharpDuotone, CoconutIconRegular as CoconutIconRegularSharpDuotone, CoconutIconSolid as CoconutIconSolidSharpDuotone, CoconutIconThin as CoconutIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoconutIconLightClassic,
    "regular": CoconutIconRegularClassic,
    "solid": CoconutIconSolidClassic,
    "thin": CoconutIconThinClassic,
  },
  "duotone": {
    "default": CoconutIconDefaultDuotone,
    "light": CoconutIconLightDuotone,
    "regular": CoconutIconRegularDuotone,
    "thin": CoconutIconThinDuotone,
  },
  "sharp": {
    "light": CoconutIconLightSharp,
    "regular": CoconutIconRegularSharp,
    "solid": CoconutIconSolidSharp,
    "thin": CoconutIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoconutIconLightSharpDuotone,
    "regular": CoconutIconRegularSharpDuotone,
    "solid": CoconutIconSolidSharpDuotone,
    "thin": CoconutIconThinSharpDuotone,
  },
};

export const CoconutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
