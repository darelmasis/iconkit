import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ICursorIconLight as ICursorIconLightClassic, ICursorIconRegular as ICursorIconRegularClassic, ICursorIconSolid as ICursorIconSolidClassic, ICursorIconThin as ICursorIconThinClassic } from "../static/classic/i.js";
import { ICursorIconDefault as ICursorIconDefaultDuotone, ICursorIconLight as ICursorIconLightDuotone, ICursorIconRegular as ICursorIconRegularDuotone, ICursorIconThin as ICursorIconThinDuotone } from "../static/duotone/i.js";
import { ICursorIconLight as ICursorIconLightSharp, ICursorIconRegular as ICursorIconRegularSharp, ICursorIconSolid as ICursorIconSolidSharp, ICursorIconThin as ICursorIconThinSharp } from "../static/sharp/i.js";
import { ICursorIconLight as ICursorIconLightSharpDuotone, ICursorIconRegular as ICursorIconRegularSharpDuotone, ICursorIconSolid as ICursorIconSolidSharpDuotone, ICursorIconThin as ICursorIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ICursorIconLightClassic,
    "regular": ICursorIconRegularClassic,
    "solid": ICursorIconSolidClassic,
    "thin": ICursorIconThinClassic,
  },
  "duotone": {
    "default": ICursorIconDefaultDuotone,
    "light": ICursorIconLightDuotone,
    "regular": ICursorIconRegularDuotone,
    "thin": ICursorIconThinDuotone,
  },
  "sharp": {
    "light": ICursorIconLightSharp,
    "regular": ICursorIconRegularSharp,
    "solid": ICursorIconSolidSharp,
    "thin": ICursorIconThinSharp,
  },
  "sharp-duotone": {
    "light": ICursorIconLightSharpDuotone,
    "regular": ICursorIconRegularSharpDuotone,
    "solid": ICursorIconSolidSharpDuotone,
    "thin": ICursorIconThinSharpDuotone,
  },
};

export const ICursorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
