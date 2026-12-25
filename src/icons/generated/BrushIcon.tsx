import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrushIconLight as BrushIconLightClassic, BrushIconRegular as BrushIconRegularClassic, BrushIconSolid as BrushIconSolidClassic, BrushIconThin as BrushIconThinClassic } from "../static/classic/b.js";
import { BrushIconDefault as BrushIconDefaultDuotone, BrushIconLight as BrushIconLightDuotone, BrushIconRegular as BrushIconRegularDuotone, BrushIconThin as BrushIconThinDuotone } from "../static/duotone/b.js";
import { BrushIconLight as BrushIconLightSharp, BrushIconRegular as BrushIconRegularSharp, BrushIconSolid as BrushIconSolidSharp, BrushIconThin as BrushIconThinSharp } from "../static/sharp/b.js";
import { BrushIconLight as BrushIconLightSharpDuotone, BrushIconRegular as BrushIconRegularSharpDuotone, BrushIconSolid as BrushIconSolidSharpDuotone, BrushIconThin as BrushIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrushIconLightClassic,
    "regular": BrushIconRegularClassic,
    "solid": BrushIconSolidClassic,
    "thin": BrushIconThinClassic,
  },
  "duotone": {
    "default": BrushIconDefaultDuotone,
    "light": BrushIconLightDuotone,
    "regular": BrushIconRegularDuotone,
    "thin": BrushIconThinDuotone,
  },
  "sharp": {
    "light": BrushIconLightSharp,
    "regular": BrushIconRegularSharp,
    "solid": BrushIconSolidSharp,
    "thin": BrushIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrushIconLightSharpDuotone,
    "regular": BrushIconRegularSharpDuotone,
    "solid": BrushIconSolidSharpDuotone,
    "thin": BrushIconThinSharpDuotone,
  },
};

export const BrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
