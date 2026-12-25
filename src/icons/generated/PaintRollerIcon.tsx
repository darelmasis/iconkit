import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaintRollerIconLight as PaintRollerIconLightClassic, PaintRollerIconRegular as PaintRollerIconRegularClassic, PaintRollerIconSolid as PaintRollerIconSolidClassic, PaintRollerIconThin as PaintRollerIconThinClassic } from "../static/classic/p.js";
import { PaintRollerIconDefault as PaintRollerIconDefaultDuotone, PaintRollerIconLight as PaintRollerIconLightDuotone, PaintRollerIconRegular as PaintRollerIconRegularDuotone, PaintRollerIconThin as PaintRollerIconThinDuotone } from "../static/duotone/p.js";
import { PaintRollerIconLight as PaintRollerIconLightSharp, PaintRollerIconRegular as PaintRollerIconRegularSharp, PaintRollerIconSolid as PaintRollerIconSolidSharp, PaintRollerIconThin as PaintRollerIconThinSharp } from "../static/sharp/p.js";
import { PaintRollerIconLight as PaintRollerIconLightSharpDuotone, PaintRollerIconRegular as PaintRollerIconRegularSharpDuotone, PaintRollerIconSolid as PaintRollerIconSolidSharpDuotone, PaintRollerIconThin as PaintRollerIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PaintRollerIconLightClassic,
    "regular": PaintRollerIconRegularClassic,
    "solid": PaintRollerIconSolidClassic,
    "thin": PaintRollerIconThinClassic,
  },
  "duotone": {
    "default": PaintRollerIconDefaultDuotone,
    "light": PaintRollerIconLightDuotone,
    "regular": PaintRollerIconRegularDuotone,
    "thin": PaintRollerIconThinDuotone,
  },
  "sharp": {
    "light": PaintRollerIconLightSharp,
    "regular": PaintRollerIconRegularSharp,
    "solid": PaintRollerIconSolidSharp,
    "thin": PaintRollerIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaintRollerIconLightSharpDuotone,
    "regular": PaintRollerIconRegularSharpDuotone,
    "solid": PaintRollerIconSolidSharpDuotone,
    "thin": PaintRollerIconThinSharpDuotone,
  },
};

export const PaintRollerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
