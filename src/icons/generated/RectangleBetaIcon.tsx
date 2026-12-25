import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleBetaIconLight as RectangleBetaIconLightClassic, RectangleBetaIconRegular as RectangleBetaIconRegularClassic, RectangleBetaIconSolid as RectangleBetaIconSolidClassic, RectangleBetaIconThin as RectangleBetaIconThinClassic } from "../static/classic/r.js";
import { RectangleBetaIconDefault as RectangleBetaIconDefaultDuotone, RectangleBetaIconLight as RectangleBetaIconLightDuotone, RectangleBetaIconRegular as RectangleBetaIconRegularDuotone, RectangleBetaIconThin as RectangleBetaIconThinDuotone } from "../static/duotone/r.js";
import { RectangleBetaIconLight as RectangleBetaIconLightSharp, RectangleBetaIconRegular as RectangleBetaIconRegularSharp, RectangleBetaIconSolid as RectangleBetaIconSolidSharp, RectangleBetaIconThin as RectangleBetaIconThinSharp } from "../static/sharp/r.js";
import { RectangleBetaIconLight as RectangleBetaIconLightSharpDuotone, RectangleBetaIconRegular as RectangleBetaIconRegularSharpDuotone, RectangleBetaIconSolid as RectangleBetaIconSolidSharpDuotone, RectangleBetaIconThin as RectangleBetaIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleBetaIconLightClassic,
    "regular": RectangleBetaIconRegularClassic,
    "solid": RectangleBetaIconSolidClassic,
    "thin": RectangleBetaIconThinClassic,
  },
  "duotone": {
    "default": RectangleBetaIconDefaultDuotone,
    "light": RectangleBetaIconLightDuotone,
    "regular": RectangleBetaIconRegularDuotone,
    "thin": RectangleBetaIconThinDuotone,
  },
  "sharp": {
    "light": RectangleBetaIconLightSharp,
    "regular": RectangleBetaIconRegularSharp,
    "solid": RectangleBetaIconSolidSharp,
    "thin": RectangleBetaIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleBetaIconLightSharpDuotone,
    "regular": RectangleBetaIconRegularSharpDuotone,
    "solid": RectangleBetaIconSolidSharpDuotone,
    "thin": RectangleBetaIconThinSharpDuotone,
  },
};

export const RectangleBetaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
