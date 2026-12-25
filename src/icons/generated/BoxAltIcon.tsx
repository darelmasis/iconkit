import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxAltIconLight as BoxAltIconLightClassic, BoxAltIconRegular as BoxAltIconRegularClassic, BoxAltIconSolid as BoxAltIconSolidClassic, BoxAltIconThin as BoxAltIconThinClassic } from "../static/classic/b.js";
import { BoxAltIconDefault as BoxAltIconDefaultDuotone, BoxAltIconLight as BoxAltIconLightDuotone, BoxAltIconRegular as BoxAltIconRegularDuotone, BoxAltIconThin as BoxAltIconThinDuotone } from "../static/duotone/b.js";
import { BoxAltIconLight as BoxAltIconLightSharp, BoxAltIconRegular as BoxAltIconRegularSharp, BoxAltIconSolid as BoxAltIconSolidSharp, BoxAltIconThin as BoxAltIconThinSharp } from "../static/sharp/b.js";
import { BoxAltIconLight as BoxAltIconLightSharpDuotone, BoxAltIconRegular as BoxAltIconRegularSharpDuotone, BoxAltIconSolid as BoxAltIconSolidSharpDuotone, BoxAltIconThin as BoxAltIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxAltIconLightClassic,
    "regular": BoxAltIconRegularClassic,
    "solid": BoxAltIconSolidClassic,
    "thin": BoxAltIconThinClassic,
  },
  "duotone": {
    "default": BoxAltIconDefaultDuotone,
    "light": BoxAltIconLightDuotone,
    "regular": BoxAltIconRegularDuotone,
    "thin": BoxAltIconThinDuotone,
  },
  "sharp": {
    "light": BoxAltIconLightSharp,
    "regular": BoxAltIconRegularSharp,
    "solid": BoxAltIconSolidSharp,
    "thin": BoxAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxAltIconLightSharpDuotone,
    "regular": BoxAltIconRegularSharpDuotone,
    "solid": BoxAltIconSolidSharpDuotone,
    "thin": BoxAltIconThinSharpDuotone,
  },
};

export const BoxAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
