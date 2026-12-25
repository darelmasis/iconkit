import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxFragileIconLight as BoxFragileIconLightClassic, BoxFragileIconRegular as BoxFragileIconRegularClassic, BoxFragileIconSolid as BoxFragileIconSolidClassic, BoxFragileIconThin as BoxFragileIconThinClassic } from "../static/classic/b.js";
import { BoxFragileIconDefault as BoxFragileIconDefaultDuotone, BoxFragileIconLight as BoxFragileIconLightDuotone, BoxFragileIconRegular as BoxFragileIconRegularDuotone, BoxFragileIconThin as BoxFragileIconThinDuotone } from "../static/duotone/b.js";
import { BoxFragileIconLight as BoxFragileIconLightSharp, BoxFragileIconRegular as BoxFragileIconRegularSharp, BoxFragileIconSolid as BoxFragileIconSolidSharp, BoxFragileIconThin as BoxFragileIconThinSharp } from "../static/sharp/b.js";
import { BoxFragileIconLight as BoxFragileIconLightSharpDuotone, BoxFragileIconRegular as BoxFragileIconRegularSharpDuotone, BoxFragileIconSolid as BoxFragileIconSolidSharpDuotone, BoxFragileIconThin as BoxFragileIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxFragileIconLightClassic,
    "regular": BoxFragileIconRegularClassic,
    "solid": BoxFragileIconSolidClassic,
    "thin": BoxFragileIconThinClassic,
  },
  "duotone": {
    "default": BoxFragileIconDefaultDuotone,
    "light": BoxFragileIconLightDuotone,
    "regular": BoxFragileIconRegularDuotone,
    "thin": BoxFragileIconThinDuotone,
  },
  "sharp": {
    "light": BoxFragileIconLightSharp,
    "regular": BoxFragileIconRegularSharp,
    "solid": BoxFragileIconSolidSharp,
    "thin": BoxFragileIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxFragileIconLightSharpDuotone,
    "regular": BoxFragileIconRegularSharpDuotone,
    "solid": BoxFragileIconSolidSharpDuotone,
    "thin": BoxFragileIconThinSharpDuotone,
  },
};

export const BoxFragileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
