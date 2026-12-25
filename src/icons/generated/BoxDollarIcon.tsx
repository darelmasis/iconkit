import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxDollarIconLight as BoxDollarIconLightClassic, BoxDollarIconRegular as BoxDollarIconRegularClassic, BoxDollarIconSolid as BoxDollarIconSolidClassic, BoxDollarIconThin as BoxDollarIconThinClassic } from "../static/classic/b.js";
import { BoxDollarIconDefault as BoxDollarIconDefaultDuotone, BoxDollarIconLight as BoxDollarIconLightDuotone, BoxDollarIconRegular as BoxDollarIconRegularDuotone, BoxDollarIconThin as BoxDollarIconThinDuotone } from "../static/duotone/b.js";
import { BoxDollarIconLight as BoxDollarIconLightSharp, BoxDollarIconRegular as BoxDollarIconRegularSharp, BoxDollarIconSolid as BoxDollarIconSolidSharp, BoxDollarIconThin as BoxDollarIconThinSharp } from "../static/sharp/b.js";
import { BoxDollarIconLight as BoxDollarIconLightSharpDuotone, BoxDollarIconRegular as BoxDollarIconRegularSharpDuotone, BoxDollarIconSolid as BoxDollarIconSolidSharpDuotone, BoxDollarIconThin as BoxDollarIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxDollarIconLightClassic,
    "regular": BoxDollarIconRegularClassic,
    "solid": BoxDollarIconSolidClassic,
    "thin": BoxDollarIconThinClassic,
  },
  "duotone": {
    "default": BoxDollarIconDefaultDuotone,
    "light": BoxDollarIconLightDuotone,
    "regular": BoxDollarIconRegularDuotone,
    "thin": BoxDollarIconThinDuotone,
  },
  "sharp": {
    "light": BoxDollarIconLightSharp,
    "regular": BoxDollarIconRegularSharp,
    "solid": BoxDollarIconSolidSharp,
    "thin": BoxDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxDollarIconLightSharpDuotone,
    "regular": BoxDollarIconRegularSharpDuotone,
    "solid": BoxDollarIconSolidSharpDuotone,
    "thin": BoxDollarIconThinSharpDuotone,
  },
};

export const BoxDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
