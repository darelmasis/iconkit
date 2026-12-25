import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleIrcIconLight as RectangleIrcIconLightClassic, RectangleIrcIconRegular as RectangleIrcIconRegularClassic, RectangleIrcIconSolid as RectangleIrcIconSolidClassic, RectangleIrcIconThin as RectangleIrcIconThinClassic } from "../static/classic/r.js";
import { RectangleIrcIconDefault as RectangleIrcIconDefaultDuotone, RectangleIrcIconLight as RectangleIrcIconLightDuotone, RectangleIrcIconRegular as RectangleIrcIconRegularDuotone, RectangleIrcIconThin as RectangleIrcIconThinDuotone } from "../static/duotone/r.js";
import { RectangleIrcIconLight as RectangleIrcIconLightSharp, RectangleIrcIconRegular as RectangleIrcIconRegularSharp, RectangleIrcIconSolid as RectangleIrcIconSolidSharp, RectangleIrcIconThin as RectangleIrcIconThinSharp } from "../static/sharp/r.js";
import { RectangleIrcIconLight as RectangleIrcIconLightSharpDuotone, RectangleIrcIconRegular as RectangleIrcIconRegularSharpDuotone, RectangleIrcIconSolid as RectangleIrcIconSolidSharpDuotone, RectangleIrcIconThin as RectangleIrcIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleIrcIconLightClassic,
    "regular": RectangleIrcIconRegularClassic,
    "solid": RectangleIrcIconSolidClassic,
    "thin": RectangleIrcIconThinClassic,
  },
  "duotone": {
    "default": RectangleIrcIconDefaultDuotone,
    "light": RectangleIrcIconLightDuotone,
    "regular": RectangleIrcIconRegularDuotone,
    "thin": RectangleIrcIconThinDuotone,
  },
  "sharp": {
    "light": RectangleIrcIconLightSharp,
    "regular": RectangleIrcIconRegularSharp,
    "solid": RectangleIrcIconSolidSharp,
    "thin": RectangleIrcIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleIrcIconLightSharpDuotone,
    "regular": RectangleIrcIconRegularSharpDuotone,
    "solid": RectangleIrcIconSolidSharpDuotone,
    "thin": RectangleIrcIconThinSharpDuotone,
  },
};

export const RectangleIrcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
