import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxUpIconLight as BoxUpIconLightClassic, BoxUpIconRegular as BoxUpIconRegularClassic, BoxUpIconSolid as BoxUpIconSolidClassic, BoxUpIconThin as BoxUpIconThinClassic } from "../static/classic/b.js";
import { BoxUpIconDefault as BoxUpIconDefaultDuotone, BoxUpIconLight as BoxUpIconLightDuotone, BoxUpIconRegular as BoxUpIconRegularDuotone, BoxUpIconThin as BoxUpIconThinDuotone } from "../static/duotone/b.js";
import { BoxUpIconLight as BoxUpIconLightSharp, BoxUpIconRegular as BoxUpIconRegularSharp, BoxUpIconSolid as BoxUpIconSolidSharp, BoxUpIconThin as BoxUpIconThinSharp } from "../static/sharp/b.js";
import { BoxUpIconLight as BoxUpIconLightSharpDuotone, BoxUpIconRegular as BoxUpIconRegularSharpDuotone, BoxUpIconSolid as BoxUpIconSolidSharpDuotone, BoxUpIconThin as BoxUpIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxUpIconLightClassic,
    "regular": BoxUpIconRegularClassic,
    "solid": BoxUpIconSolidClassic,
    "thin": BoxUpIconThinClassic,
  },
  "duotone": {
    "default": BoxUpIconDefaultDuotone,
    "light": BoxUpIconLightDuotone,
    "regular": BoxUpIconRegularDuotone,
    "thin": BoxUpIconThinDuotone,
  },
  "sharp": {
    "light": BoxUpIconLightSharp,
    "regular": BoxUpIconRegularSharp,
    "solid": BoxUpIconSolidSharp,
    "thin": BoxUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxUpIconLightSharpDuotone,
    "regular": BoxUpIconRegularSharpDuotone,
    "solid": BoxUpIconSolidSharpDuotone,
    "thin": BoxUpIconThinSharpDuotone,
  },
};

export const BoxUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
