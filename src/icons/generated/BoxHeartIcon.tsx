import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxHeartIconLight as BoxHeartIconLightClassic, BoxHeartIconRegular as BoxHeartIconRegularClassic, BoxHeartIconSolid as BoxHeartIconSolidClassic, BoxHeartIconThin as BoxHeartIconThinClassic } from "../static/classic/b.js";
import { BoxHeartIconDefault as BoxHeartIconDefaultDuotone, BoxHeartIconLight as BoxHeartIconLightDuotone, BoxHeartIconRegular as BoxHeartIconRegularDuotone, BoxHeartIconThin as BoxHeartIconThinDuotone } from "../static/duotone/b.js";
import { BoxHeartIconLight as BoxHeartIconLightSharp, BoxHeartIconRegular as BoxHeartIconRegularSharp, BoxHeartIconSolid as BoxHeartIconSolidSharp, BoxHeartIconThin as BoxHeartIconThinSharp } from "../static/sharp/b.js";
import { BoxHeartIconLight as BoxHeartIconLightSharpDuotone, BoxHeartIconRegular as BoxHeartIconRegularSharpDuotone, BoxHeartIconSolid as BoxHeartIconSolidSharpDuotone, BoxHeartIconThin as BoxHeartIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxHeartIconLightClassic,
    "regular": BoxHeartIconRegularClassic,
    "solid": BoxHeartIconSolidClassic,
    "thin": BoxHeartIconThinClassic,
  },
  "duotone": {
    "default": BoxHeartIconDefaultDuotone,
    "light": BoxHeartIconLightDuotone,
    "regular": BoxHeartIconRegularDuotone,
    "thin": BoxHeartIconThinDuotone,
  },
  "sharp": {
    "light": BoxHeartIconLightSharp,
    "regular": BoxHeartIconRegularSharp,
    "solid": BoxHeartIconSolidSharp,
    "thin": BoxHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxHeartIconLightSharpDuotone,
    "regular": BoxHeartIconRegularSharpDuotone,
    "solid": BoxHeartIconSolidSharpDuotone,
    "thin": BoxHeartIconThinSharpDuotone,
  },
};

export const BoxHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
