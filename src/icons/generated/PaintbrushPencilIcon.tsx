import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaintbrushPencilIconLight as PaintbrushPencilIconLightClassic, PaintbrushPencilIconRegular as PaintbrushPencilIconRegularClassic, PaintbrushPencilIconSolid as PaintbrushPencilIconSolidClassic, PaintbrushPencilIconThin as PaintbrushPencilIconThinClassic } from "../static/classic/p.js";
import { PaintbrushPencilIconDefault as PaintbrushPencilIconDefaultDuotone, PaintbrushPencilIconLight as PaintbrushPencilIconLightDuotone, PaintbrushPencilIconRegular as PaintbrushPencilIconRegularDuotone, PaintbrushPencilIconThin as PaintbrushPencilIconThinDuotone } from "../static/duotone/p.js";
import { PaintbrushPencilIconLight as PaintbrushPencilIconLightSharp, PaintbrushPencilIconRegular as PaintbrushPencilIconRegularSharp, PaintbrushPencilIconSolid as PaintbrushPencilIconSolidSharp, PaintbrushPencilIconThin as PaintbrushPencilIconThinSharp } from "../static/sharp/p.js";
import { PaintbrushPencilIconLight as PaintbrushPencilIconLightSharpDuotone, PaintbrushPencilIconRegular as PaintbrushPencilIconRegularSharpDuotone, PaintbrushPencilIconSolid as PaintbrushPencilIconSolidSharpDuotone, PaintbrushPencilIconThin as PaintbrushPencilIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PaintbrushPencilIconLightClassic,
    "regular": PaintbrushPencilIconRegularClassic,
    "solid": PaintbrushPencilIconSolidClassic,
    "thin": PaintbrushPencilIconThinClassic,
  },
  "duotone": {
    "default": PaintbrushPencilIconDefaultDuotone,
    "light": PaintbrushPencilIconLightDuotone,
    "regular": PaintbrushPencilIconRegularDuotone,
    "thin": PaintbrushPencilIconThinDuotone,
  },
  "sharp": {
    "light": PaintbrushPencilIconLightSharp,
    "regular": PaintbrushPencilIconRegularSharp,
    "solid": PaintbrushPencilIconSolidSharp,
    "thin": PaintbrushPencilIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaintbrushPencilIconLightSharpDuotone,
    "regular": PaintbrushPencilIconRegularSharpDuotone,
    "solid": PaintbrushPencilIconSolidSharpDuotone,
    "thin": PaintbrushPencilIconThinSharpDuotone,
  },
};

export const PaintbrushPencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
