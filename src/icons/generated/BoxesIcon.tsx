import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxesIconLight as BoxesIconLightClassic, BoxesIconRegular as BoxesIconRegularClassic, BoxesIconSolid as BoxesIconSolidClassic, BoxesIconThin as BoxesIconThinClassic } from "../static/classic/b.js";
import { BoxesIconDefault as BoxesIconDefaultDuotone, BoxesIconLight as BoxesIconLightDuotone, BoxesIconRegular as BoxesIconRegularDuotone, BoxesIconThin as BoxesIconThinDuotone } from "../static/duotone/b.js";
import { BoxesIconLight as BoxesIconLightSharp, BoxesIconRegular as BoxesIconRegularSharp, BoxesIconSolid as BoxesIconSolidSharp, BoxesIconThin as BoxesIconThinSharp } from "../static/sharp/b.js";
import { BoxesIconLight as BoxesIconLightSharpDuotone, BoxesIconRegular as BoxesIconRegularSharpDuotone, BoxesIconSolid as BoxesIconSolidSharpDuotone, BoxesIconThin as BoxesIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxesIconLightClassic,
    "regular": BoxesIconRegularClassic,
    "solid": BoxesIconSolidClassic,
    "thin": BoxesIconThinClassic,
  },
  "duotone": {
    "default": BoxesIconDefaultDuotone,
    "light": BoxesIconLightDuotone,
    "regular": BoxesIconRegularDuotone,
    "thin": BoxesIconThinDuotone,
  },
  "sharp": {
    "light": BoxesIconLightSharp,
    "regular": BoxesIconRegularSharp,
    "solid": BoxesIconSolidSharp,
    "thin": BoxesIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxesIconLightSharpDuotone,
    "regular": BoxesIconRegularSharpDuotone,
    "solid": BoxesIconSolidSharpDuotone,
    "thin": BoxesIconThinSharpDuotone,
  },
};

export const BoxesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
