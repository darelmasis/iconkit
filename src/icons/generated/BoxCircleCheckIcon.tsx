import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxCircleCheckIconLight as BoxCircleCheckIconLightClassic, BoxCircleCheckIconRegular as BoxCircleCheckIconRegularClassic, BoxCircleCheckIconSolid as BoxCircleCheckIconSolidClassic, BoxCircleCheckIconThin as BoxCircleCheckIconThinClassic } from "../static/classic/b.js";
import { BoxCircleCheckIconDefault as BoxCircleCheckIconDefaultDuotone, BoxCircleCheckIconLight as BoxCircleCheckIconLightDuotone, BoxCircleCheckIconRegular as BoxCircleCheckIconRegularDuotone, BoxCircleCheckIconThin as BoxCircleCheckIconThinDuotone } from "../static/duotone/b.js";
import { BoxCircleCheckIconLight as BoxCircleCheckIconLightSharp, BoxCircleCheckIconRegular as BoxCircleCheckIconRegularSharp, BoxCircleCheckIconSolid as BoxCircleCheckIconSolidSharp, BoxCircleCheckIconThin as BoxCircleCheckIconThinSharp } from "../static/sharp/b.js";
import { BoxCircleCheckIconLight as BoxCircleCheckIconLightSharpDuotone, BoxCircleCheckIconRegular as BoxCircleCheckIconRegularSharpDuotone, BoxCircleCheckIconSolid as BoxCircleCheckIconSolidSharpDuotone, BoxCircleCheckIconThin as BoxCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxCircleCheckIconLightClassic,
    "regular": BoxCircleCheckIconRegularClassic,
    "solid": BoxCircleCheckIconSolidClassic,
    "thin": BoxCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": BoxCircleCheckIconDefaultDuotone,
    "light": BoxCircleCheckIconLightDuotone,
    "regular": BoxCircleCheckIconRegularDuotone,
    "thin": BoxCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": BoxCircleCheckIconLightSharp,
    "regular": BoxCircleCheckIconRegularSharp,
    "solid": BoxCircleCheckIconSolidSharp,
    "thin": BoxCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxCircleCheckIconLightSharpDuotone,
    "regular": BoxCircleCheckIconRegularSharpDuotone,
    "solid": BoxCircleCheckIconSolidSharpDuotone,
    "thin": BoxCircleCheckIconThinSharpDuotone,
  },
};

export const BoxCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
