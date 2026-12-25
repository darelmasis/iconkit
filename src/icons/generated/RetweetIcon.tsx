import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RetweetIconLight as RetweetIconLightClassic, RetweetIconRegular as RetweetIconRegularClassic, RetweetIconSolid as RetweetIconSolidClassic, RetweetIconThin as RetweetIconThinClassic } from "../static/classic/r.js";
import { RetweetIconDefault as RetweetIconDefaultDuotone, RetweetIconLight as RetweetIconLightDuotone, RetweetIconRegular as RetweetIconRegularDuotone, RetweetIconThin as RetweetIconThinDuotone } from "../static/duotone/r.js";
import { RetweetIconLight as RetweetIconLightSharp, RetweetIconRegular as RetweetIconRegularSharp, RetweetIconSolid as RetweetIconSolidSharp, RetweetIconThin as RetweetIconThinSharp } from "../static/sharp/r.js";
import { RetweetIconLight as RetweetIconLightSharpDuotone, RetweetIconRegular as RetweetIconRegularSharpDuotone, RetweetIconSolid as RetweetIconSolidSharpDuotone, RetweetIconThin as RetweetIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RetweetIconLightClassic,
    "regular": RetweetIconRegularClassic,
    "solid": RetweetIconSolidClassic,
    "thin": RetweetIconThinClassic,
  },
  "duotone": {
    "default": RetweetIconDefaultDuotone,
    "light": RetweetIconLightDuotone,
    "regular": RetweetIconRegularDuotone,
    "thin": RetweetIconThinDuotone,
  },
  "sharp": {
    "light": RetweetIconLightSharp,
    "regular": RetweetIconRegularSharp,
    "solid": RetweetIconSolidSharp,
    "thin": RetweetIconThinSharp,
  },
  "sharp-duotone": {
    "light": RetweetIconLightSharpDuotone,
    "regular": RetweetIconRegularSharpDuotone,
    "solid": RetweetIconSolidSharpDuotone,
    "thin": RetweetIconThinSharpDuotone,
  },
};

export const RetweetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
