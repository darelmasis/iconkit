import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleSdIconLight as RectangleSdIconLightClassic, RectangleSdIconRegular as RectangleSdIconRegularClassic, RectangleSdIconSolid as RectangleSdIconSolidClassic, RectangleSdIconThin as RectangleSdIconThinClassic } from "../static/classic/r.js";
import { RectangleSdIconDefault as RectangleSdIconDefaultDuotone, RectangleSdIconLight as RectangleSdIconLightDuotone, RectangleSdIconRegular as RectangleSdIconRegularDuotone, RectangleSdIconThin as RectangleSdIconThinDuotone } from "../static/duotone/r.js";
import { RectangleSdIconLight as RectangleSdIconLightSharp, RectangleSdIconRegular as RectangleSdIconRegularSharp, RectangleSdIconSolid as RectangleSdIconSolidSharp, RectangleSdIconThin as RectangleSdIconThinSharp } from "../static/sharp/r.js";
import { RectangleSdIconLight as RectangleSdIconLightSharpDuotone, RectangleSdIconRegular as RectangleSdIconRegularSharpDuotone, RectangleSdIconSolid as RectangleSdIconSolidSharpDuotone, RectangleSdIconThin as RectangleSdIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleSdIconLightClassic,
    "regular": RectangleSdIconRegularClassic,
    "solid": RectangleSdIconSolidClassic,
    "thin": RectangleSdIconThinClassic,
  },
  "duotone": {
    "default": RectangleSdIconDefaultDuotone,
    "light": RectangleSdIconLightDuotone,
    "regular": RectangleSdIconRegularDuotone,
    "thin": RectangleSdIconThinDuotone,
  },
  "sharp": {
    "light": RectangleSdIconLightSharp,
    "regular": RectangleSdIconRegularSharp,
    "solid": RectangleSdIconSolidSharp,
    "thin": RectangleSdIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleSdIconLightSharpDuotone,
    "regular": RectangleSdIconRegularSharpDuotone,
    "solid": RectangleSdIconSolidSharpDuotone,
    "thin": RectangleSdIconThinSharpDuotone,
  },
};

export const RectangleSdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
