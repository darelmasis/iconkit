import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ConstructionIconLight as ConstructionIconLightClassic, ConstructionIconRegular as ConstructionIconRegularClassic, ConstructionIconSolid as ConstructionIconSolidClassic, ConstructionIconThin as ConstructionIconThinClassic } from "../static/classic/c.js";
import { ConstructionIconDefault as ConstructionIconDefaultDuotone, ConstructionIconLight as ConstructionIconLightDuotone, ConstructionIconRegular as ConstructionIconRegularDuotone, ConstructionIconThin as ConstructionIconThinDuotone } from "../static/duotone/c.js";
import { ConstructionIconLight as ConstructionIconLightSharp, ConstructionIconRegular as ConstructionIconRegularSharp, ConstructionIconSolid as ConstructionIconSolidSharp, ConstructionIconThin as ConstructionIconThinSharp } from "../static/sharp/c.js";
import { ConstructionIconLight as ConstructionIconLightSharpDuotone, ConstructionIconRegular as ConstructionIconRegularSharpDuotone, ConstructionIconSolid as ConstructionIconSolidSharpDuotone, ConstructionIconThin as ConstructionIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ConstructionIconLightClassic,
    "regular": ConstructionIconRegularClassic,
    "solid": ConstructionIconSolidClassic,
    "thin": ConstructionIconThinClassic,
  },
  "duotone": {
    "default": ConstructionIconDefaultDuotone,
    "light": ConstructionIconLightDuotone,
    "regular": ConstructionIconRegularDuotone,
    "thin": ConstructionIconThinDuotone,
  },
  "sharp": {
    "light": ConstructionIconLightSharp,
    "regular": ConstructionIconRegularSharp,
    "solid": ConstructionIconSolidSharp,
    "thin": ConstructionIconThinSharp,
  },
  "sharp-duotone": {
    "light": ConstructionIconLightSharpDuotone,
    "regular": ConstructionIconRegularSharpDuotone,
    "solid": ConstructionIconSolidSharpDuotone,
    "thin": ConstructionIconThinSharpDuotone,
  },
};

export const ConstructionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
